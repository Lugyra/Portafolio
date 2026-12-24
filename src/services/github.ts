import { t } from '../i18n';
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

type Metric = 'repos' | 'primary' | 'commits';

export function initGithubStats() {
  const panel = document.querySelector<HTMLElement>('[data-github-stats]')!;
  const el = (selector: string) => panel.querySelector<HTMLElement>(selector)!;
  el('.gh-live-badge').textContent = stats.date;
  const orgs = Object.entries(stats.orgs);
  const orgTotal = orgs.reduce((n, [, count]) => n + count, 0);
  const others = stats.repos - stats.own - orgTotal;
  el('[data-scope]').textContent = `${stats.own} ${t('propios')} · ${orgTotal} ${t('de organizaciones')} · ${others} ${t('de colaboradores')}`;
  el('[data-contributions]').textContent = stats.contributions.toLocaleString(document.documentElement.lang);
  for (const [org, count] of orgs.sort((a,b) => b[1] - a[1])) {
    const li = document.createElement('li');
    li.textContent = `${org} · ${count}`;
    el('[data-org-list]').append(li);
  }
  for (const key of ['repos', 'orgs', 'stars', 'followers'] as const) {
    animateCount(el(`[data-gh-${key}]`), key === 'orgs' ? orgs.length : stats[key]);
  }

  const languages = Object.entries(stats.languages);
  const missing = stats.repos - languages.reduce((n, [, row]) => n + row.primary, 0);
  const notes = {
    repos: t('Repositorios que usan cada lenguaje. Un proyecto puede contar en varias filas.'),
    primary: t('Repositorios por lenguaje principal. Sin clasificar') + ': ' + missing,
    commits: t('Mis commits por lenguaje principal del repositorio, independientemente del archivo modificado.'),
  };
  const buttons = panel.querySelectorAll<HTMLButtonElement>('[data-metric]');
  function render(metric: Metric) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.metric === metric)));
    el('[data-gh-note]').textContent = notes[metric];
    const list = el('[data-gh-langs]');
    list.replaceChildren();
    const sorted = languages.filter(([, v]) => v[metric]).sort((a, b) => b[1][metric] - a[1][metric]);
    for (const [name, data] of sorted) {
      const row = document.createElement('div');
      row.className = 'gh-lang-row';
      row.innerHTML = '<span class="gh-lang-name"></span><div class="gh-lang-bar"><i></i></div><span class="gh-lang-pct"></span>';
      row.firstElementChild!.textContent = name;
      row.lastElementChild!.textContent = String(data[metric]);
      const bar = row.querySelector('i')!;
      bar.style.width = (100 * data[metric] / sorted[0][1][metric]) + '%';
      bar.style.background = data.color || '#aeb8c7';
      list.appendChild(row);
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.metric as Metric)));
  render('repos');
  panel.classList.add('gh-loaded');
}
