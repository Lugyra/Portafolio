from collections import Counter
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
import subprocess
from time import sleep


LOGIN = "Lugyra"
REPO_REF = "id visibility"
REPO_DETAILS = "id visibility owner { login __typename } stargazerCount primaryLanguage { name } languages(first:100) { nodes { name color } pageInfo { hasNextPage } }"
PAGE_SIZE = 100
CONTRIBUTIONS = (
    "commitContributionsByRepository",
    "issueContributionsByRepository",
    "pullRequestContributionsByRepository",
    "pullRequestReviewContributionsByRepository",
)


def github_query(query, variables):
    request = json.dumps({"query": query, "variables": variables})
    for attempt in range(3):
        try:
            response = subprocess.run(
                ["gh", "api", "graphql", "--input", "-"],
                input=request,
                text=True,
                capture_output=True,
                timeout=30,
            )
        except subprocess.TimeoutExpired as error:
            if attempt == 2:
                raise RuntimeError("GitHub GraphQL did not respond within 30 seconds.") from error
        else:
            if response.returncode == 0:
                break
            retryable = re.search(r"\bHTTP (429|5\d\d)\b", response.stderr)
            if attempt == 2 or not retryable:
                # Report the status without printing a response that may contain account data.
                status = re.search(r"\bHTTP \d{3}\b", response.stderr)
                detail = f" ({status.group()})" if status else ""
                raise RuntimeError(f"GitHub GraphQL request failed{detail}.")
        sleep(2 ** attempt)
    data = json.loads(response.stdout)
    if data.get("errors") or not isinstance(data.get("data"), dict):
        raise RuntimeError("GitHub returned incomplete GraphQL data.")
    return data["data"]


def user_query(fields, variables="", **values):
    data = github_query(
        f"query($login: String!{variables}) {{ user(login: $login) {{ {fields} }} }}",
        {"login": LOGIN, **values},
    )
    if not data.get("user"):
        raise RuntimeError("GitHub returned no profile data.")
    return data["user"]


def pages(field, arguments, selection):
    cursor = None
    seen_cursors = set()
    while True:
        page = user_query(
            f"""{field}(first: {PAGE_SIZE}, after: $cursor {arguments}) {{
              nodes {{ {selection} }}
              pageInfo {{ hasNextPage endCursor }}
            }}""",
            ", $cursor: String",
            cursor=cursor,
        )[field]
        yield from (node for node in page["nodes"] if node is not None)
        page_info = page["pageInfo"]
        if not page_info["hasNextPage"]:
            return
        cursor = page_info["endCursor"]
        if not cursor or cursor in seen_cursors:
            raise RuntimeError(f"GitHub pagination stalled on {field}.")
        seen_cursors.add(cursor)


def history(start, end):
    # Split busy date ranges when GitHub caps repositories or days with commits.
    fields = " ".join(
        f"{field}(maxRepositories: {PAGE_SIZE}) {{ repository {{ {REPO_REF} }} "
        + (f"contributions(first: {PAGE_SIZE}) {{ nodes {{ commitCount }} pageInfo {{ hasNextPage }} }} "
           if field == "commitContributionsByRepository" else "")
        + "}"
        for field in CONTRIBUTIONS
    )
    collection = user_query(
        f"contributionsCollection(from: $start, to: $end) {{ {fields} }}",
        ", $start: DateTime!, $end: DateTime!",
        start=start.isoformat(),
        end=end.isoformat(),
    )["contributionsCollection"]
    commit_groups = collection["commitContributionsByRepository"]
    if any(len(group) >= PAGE_SIZE for group in collection.values()) or any(
        entry["contributions"]["pageInfo"]["hasNextPage"] for entry in commit_groups
    ):
        if end - start < timedelta(days=1):
            raise RuntimeError("GitHub's contribution limit was reached within one day.")
        midpoint = (start + (end - start) // 2).replace(hour=0, minute=0, second=0, microsecond=0)
        midpoint = max(midpoint, start + timedelta(days=1))
        yield from history(start, midpoint - timedelta(seconds=1))
        yield from history(midpoint, end)
        return
    for group in collection.values():
        for entry in group:
            days = entry.get("contributions", {}).get("nodes", [])
            yield entry["repository"], sum(day["commitCount"] for day in days)


def repository_details(public_ids):
    ids = sorted(public_ids)
    for index in range(0, len(ids), PAGE_SIZE):
        batch = ids[index:index + PAGE_SIZE]
        data = github_query(
            f"query($ids: [ID!]!) {{ nodes(ids: $ids) {{ ... on Repository {{ {REPO_DETAILS} }} }} }}",
            {"ids": batch},
        )
        nodes = data["nodes"]
        if len(nodes) != len(batch):
            raise RuntimeError("GitHub returned an incomplete repository batch.")
        # A repository can become inaccessible or change visibility between requests.
        yield from (repo for repo in nodes if repo and repo.get("visibility") == "PUBLIC")


def public_repositories():
    own = pages("repositories", ", privacy: PUBLIC, ownerAffiliations: OWNER", REPO_REF)
    recent = pages("repositoriesContributedTo", ", privacy: PUBLIC, includeUserRepositories: false", REPO_REF)
    discussions = pages("repositoryDiscussions", "", f"repository {{ {REPO_REF} }}")
    discussion_comments = pages("repositoryDiscussionComments", "", f"discussion {{ repository {{ {REPO_REF} }} }}")
    sources = (
        own,
        recent,
        (item["repository"] for item in discussions),
        (item["discussion"]["repository"] for item in discussion_comments if item["discussion"]),
    )
    public_ids = {
        repository["id"]
        for source in sources
        for repository in source
        if repository and repository["visibility"] == "PUBLIC"
    }
    commit_counts = Counter()
    now = datetime.now(timezone.utc).replace(microsecond=0)
    years = user_query("contributionsCollection { contributionYears }")["contributionsCollection"]["contributionYears"]
    for year in sorted(set(years) | {now.year}):
        start = datetime(year, 1, 1, tzinfo=timezone.utc)
        end = min(datetime(year + 1, 1, 1, tzinfo=timezone.utc) - timedelta(seconds=1), now)
        for repository, commits in history(start, end):
            if repository and repository["visibility"] == "PUBLIC":
                public_ids.add(repository["id"])
                commit_counts[repository["id"]] += commits
    projects = {repo["id"]: repo for repo in repository_details(public_ids)}
    return projects, commit_counts


def snapshot():
    projects, commits = public_repositories()
    profile = user_query("followers { totalCount } repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount } contributionsCollection { contributionCalendar { totalContributions } }")
    own = [repo for repo in projects.values() if repo["owner"]["login"].lower() == LOGIN.lower()]
    if not own or len(own) != profile["repositories"]["totalCount"]:
        raise RuntimeError("Incomplete repository list")
    orgs = Counter()
    languages = {}
    for key, repo in projects.items():
        if repo["owner"]["__typename"] == "Organization":
            orgs[repo["owner"]["login"]] += 1
        if repo["languages"]["pageInfo"]["hasNextPage"]:
            raise RuntimeError("Language list truncated")
        for lang in repo["languages"]["nodes"]:
            name = lang["name"]
            row = languages.setdefault(name, dict(color=lang["color"], repos=0, primary=0, commits=0))
            row["repos"] += 1
            if repo["primaryLanguage"] and name == repo["primaryLanguage"]["name"]:
                row["primary"] += 1
                row["commits"] += commits[key]
    return {
        "date": datetime.now(timezone(timedelta(hours=-6))).date().isoformat(),
        "repos": len(projects), "own": len(own), "orgs": dict(sorted(orgs.items())),
        "stars": sum(repo["stargazerCount"] for repo in own),
        "followers": profile["followers"]["totalCount"],
        "contributions": profile["contributionsCollection"]["contributionCalendar"]["totalContributions"],
        "languages": languages,
    }


if __name__ == "__main__":
    data = snapshot()
    target = Path(__file__).resolve().parents[1] / "src/services/githubSnapshot.json"
    target.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n", encoding="utf-8")
