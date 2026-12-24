import { projects } from '../data';
import { state, setState } from '../state';

export function closeList() {
  setState({ projectListOpen: false });
}

export const bindProjects = () => {
  const list = document.querySelector<HTMLElement>('[data-project-list]')!;
  const toggle = document.querySelector<HTMLButtonElement>('[data-open-projects]')!;
  toggle.addEventListener('click', () => {
    setState({ projectListOpen: !state.projectListOpen });
    if (state.projectListOpen) {
      list.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.projectListOpen) {
      closeList();
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    const target = event.target as Node;
    if (state.projectListOpen && !list.contains(target) && !toggle.contains(target)) closeList();
  });
  list.addEventListener('click', event => {
    const card = (event.target as HTMLElement).closest<HTMLElement>('[data-project]');
    if (!card) return;
    const selectedProject = Number(card.dataset.project);
    if (!projects[selectedProject]) return;
    setState({ selectedProject, projectListOpen: false, projectTab: 'repo' });
    toggle.focus({ preventScroll: true });
    const screen = document.getElementById('proyectos');
    if (screen) screen.scrollTop = 0;
  });
  window.addEventListener('wheel', event => {
    if (state.activeSection !== 'proyectos' || state.projectListOpen || event.ctrlKey ||
        event.deltaY < 18 || window.matchMedia('(max-width: 820px)').matches) return;
    const panel = (event.target as Element).closest(".project-cta");
    if (panel && panel.scrollHeight > panel.clientHeight) return;
    const screen = document.getElementById('proyectos')!;
    if (screen.scrollHeight <= screen.clientHeight) setState({ projectListOpen: true });
  }, { passive: true });
};
