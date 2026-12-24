import { projects } from "../data";
import { language, languageKey, t } from '../i18n';
import { BackgroundLayer, StatusPanel } from './status';
import { CareerScreen } from './career';
import { LobbyScreen, ProjectFloatingList } from './lobby';
import { MissionsScreen } from './missions';
import { Navigation } from './nav';
import { ProfileScreen } from './profile';
import { state } from '../state';

type Component = (() => string) | (() => HTMLElement);

export const renderApp = (root: HTMLElement) => {
  const main = document.createElement('main');
  main.className = 'app-shell';
  main.setAttribute('data-active-section', state.activeSection);

  const toastContainer = document.createElement('div');
  toastContainer.className = 'mission-toast-container';
  toastContainer.setAttribute('aria-live', 'polite');
  toastContainer.setAttribute('aria-label', t('Notificaciones de misión'));
  main.appendChild(toastContainer);

  const components: Component[] = [
    Navigation,
    StatusPanel,
    BackgroundLayer,
    LobbyScreen as any,
    ProjectFloatingList as any,
    ProfileScreen,
    MissionsScreen,
    CareerScreen,
  ];

  components.forEach((comp) => {
    const out = (comp as any)();
    if (typeof out === 'string') {
      const tmp = document.createElement('div');
      tmp.innerHTML = out;
      while (tmp.firstChild) main.appendChild(tmp.firstChild);
    } else if (out instanceof HTMLElement) {
      main.appendChild(out);
    }
  });

  const rail = document.createElement('details');
  rail.className = 'language-rail';
  rail.innerHTML = `
    <summary aria-label="${t('Idioma')} · ${language.toUpperCase()}" title="${t('Idioma')}">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>
      </svg>
      ${language.toUpperCase()}
    </summary>
    ${(['es', 'en'] as const).map(code => `
      <button lang="${code}" data-lang="${code}" aria-pressed="${language === code}">
        ${code === 'es' ? 'Español' : 'English'}
      </button>`).join('')}
  `;
  rail.addEventListener('click', event => {
    const code = (event.target as HTMLElement).closest('button')?.dataset.lang;
    if (!code) return;
    rail.open = false;
    if (code === language) return;
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    try { localStorage.setItem(languageKey, code); } catch { /* Use URL preference. */ }
    history.replaceState({ section: state.activeSection, project: state.selectedProject,
      tab: state.projectTab, avatar: state.selectedAvatar,
      visited: state.visitedSections, missions: state.completedMissions,
      panels: state.profilePanels, repoClicked: state.repoClicked, demoClicked: state.demoClicked }, '', url);
    location.reload();
  });
  document.addEventListener('pointerdown', event => {
    if (!rail.contains(event.target as Node)) rail.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && rail.open) {
      rail.open = false;
      rail.querySelector('summary')?.focus();
    }
  });
  main.appendChild(rail);

  const footer = document.createElement('div');
  footer.innerHTML = `
    <footer class="footer-bar">
      <a href="https://github.com/Lugyra" target="_blank" rel="noreferrer">GitHub</a>
      <select class="project-filter" aria-label="${t('Filtrar proyectos')}">
        <option value="">${t('Todos')} · ${projects.length}</option>
        <option value="graphics">${t('Gráficas')}</option>
        <option value="games">${t('Videojuegos')}</option>
        <option value="web">Web</option>
        <option value="mobile">${t('Móvil')}</option>
        <option value="algorithms">${t('Algoritmos')}</option>
        <option value="ai">${t('IA')}</option>
      </select>
      <button data-mobile-projects aria-controls="project-list" aria-expanded="false">
        ${t('Ver proyectos')} · ${projects.length}
      </button>
      <a href="https://www.linkedin.com/in/luis-angel-gir%C3%B3n-ar%C3%A9valo-0b185a321/" target="_blank" rel="noreferrer">LinkedIn</a>
    </footer>
  `;
  while (footer.firstChild) main.appendChild(footer.firstChild as Node);

  root.innerHTML = '';
  root.appendChild(main);
};