import { t } from '../i18n';
import { loadStats } from './githubData';
import snapshot from './githubSnapshot.json';

const LANG_COLORS: Record<string, string> = {
  Java:             '#b07219',
  TypeScript:       '#3178c6',
  Kotlin:           '#7f52ff',
  JavaScript:       '#f1e05a',
  Python:           '#3572a5',
  Go:               '#00add8',
  HTML:             '#e34c26',
  CSS:              '#563d7c',
  Dart:             '#00b4ab',
  Swift:            '#f05138',
  Shell:            '#89e051',
  'C++':            '#f34b7d',
  C:                '#555555',
  Ruby:             '#701516',
};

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

export async function initGithubStats(): Promise<void> {
  const container = document.querySelector<HTMLElement>('[data-github-stats]');
  if (!container) return;
  const badge = container.querySelector<HTMLElement>('.gh-live-badge')!;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  let stats: Awaited<ReturnType<typeof loadStats>>;
  try {
    stats = await loadStats(async path => {
      const res = await fetch(`https://api.github.com/${path}`, { signal: controller.signal });
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    });
    badge.textContent = t('En vivo');
    badge.classList.add('is-live');
  } catch {
    stats = snapshot;
    badge.textContent = stats.date;
    badge.title = t('Datos guardados');
  } finally {
    clearTimeout(timeout);
  }

  for (const key of ['repos', 'forks', 'stars', 'followers'] as const) {
    const el = container.querySelector<HTMLElement>(`[data-gh-${key}]`);
    if (el) animateCount(el, stats[key]);
  }
  const langs = container.querySelector<HTMLElement>('[data-gh-langs]')!;
  const sorted = Object.entries(stats.languages).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, n]) => sum + n, 0);
  langs.replaceChildren();
  if (!total) langs.textContent = t('Sin datos de lenguajes');
  for (const [lang, n] of sorted.slice(0, 7)) {
    const pct = Math.round(100 * n / total);
    const row = document.createElement('div');
    row.className = 'gh-lang-row';
    row.innerHTML = '<span class="gh-lang-name"></span><div class="gh-lang-bar"><i></i></div><span class="gh-lang-pct"></span>';
    row.querySelector('.gh-lang-name')!.textContent = lang;
    row.querySelector('.gh-lang-pct')!.textContent = pct + '%';
    const bar = row.querySelector('i')!;
    bar.style.width = pct + '%';
    bar.style.background = LANG_COLORS[lang] ?? '#aeb8c7';
    langs.appendChild(row);
  }
  container.classList.add('gh-loaded');
}
