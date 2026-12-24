export const username = 'Lugyra';

type User = { public_repos: number; followers: number };
type Repo = {
  private: boolean;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
};

// Build and browser use the same public profile and counting rules.
export async function loadStats(get: <T>(path: string) => Promise<T>) {
  const path = `users/${username}`;
  const user = await get<User>(path);
  const repos: Repo[] = [];
  for (let page = 1; ; page++) {
    const batch = await get<Repo[]>(`${path}/repos?type=owner&per_page=100&page=${page}`);
    repos.push(...batch.filter(repo => repo.private === false));
    if (batch.length < 100) break;
  }
  if (repos.length !== user.public_repos) throw new Error('Incomplete GitHub response');
  const originals = repos.filter(repo => !repo.fork);
  const languages: Record<string, number> = {};
  for (const { language } of originals) {
    if (language) languages[language] = (languages[language] ?? 0) + 1;
  }
  return {
    date: new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Guatemala' }),
    repos: repos.length,
    forks: repos.length - originals.length,
    stars: originals.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: user.followers,
    languages,
  };
}
