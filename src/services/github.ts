import stats from './githubSnapshot.json';

function animateCount(el: HTMLElement, target: number, duration = 900) {
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * ease).toString();
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initGithubStats() {
  const panel = document.querySelector<HTMLElement>('[data-github-stats]')!;
  const el = (selector: string) => panel.querySelector<HTMLElement>(selector)!;
  el('.gh-live-badge').textContent = stats.date;
  const counters = { ...stats, orgs: Object.keys(stats.orgs).length };
  for (const key of ['repos', 'orgs', 'stars', 'followers'] as const) {
    animateCount(el(`[data-gh-${key}]`), counters[key]);
  }

  const list = el('[data-gh-langs]');
  list.replaceChildren();
  const sorted = Object.entries(stats.languages).sort((a, b) => b[1].repos - a[1].repos);
  for (const [name, data] of sorted) {
    const row = document.createElement('div');
    row.className = 'gh-lang-row';
    row.innerHTML = '<span class="gh-lang-name"></span><div class="gh-lang-bar"><i></i></div><span class="gh-lang-pct"></span>';
    row.firstElementChild!.textContent = name;
    row.lastElementChild!.textContent = String(data.repos);
    const bar = row.querySelector('i')!;
    bar.style.width = (100 * data.repos / sorted[0][1].repos) + '%';
    bar.style.background = data.color || '#aeb8c7';
    list.appendChild(row);
  }
  panel.classList.add('gh-loaded');
}
