import { navItems } from '../data';
import { state, setState } from '../state';
import type { SectionId } from '../types';
import { updateNav, updateProjectList, updateSeasonProgress, updateVisibleScreens } from './domUpdates';
import { closeList, openRows } from './projects';

const isSectionId = (target: string): target is SectionId =>
  navItems.some((item) => item.id === target);

export const scrollToTarget = (target: string) => {
  if (!isSectionId(target)) return;

  const visited = new Set([...state.visitedSections, target]);
  const updates: Record<string, unknown> = {
    activeSection: target,
    visitedSections: visited,
  };
  if (target !== 'proyectos' || state.activeSection !== 'proyectos') {
    closeList();
  }
  setState(updates as any);

  updateNav();
  updateVisibleScreens();
  updateProjectList();
  updateSeasonProgress();
};

export const bindNavigation = () => {
  document.addEventListener('click', (e) => {
    const button = (e.target as HTMLElement).closest<HTMLElement>(
      '[data-nav], [data-scroll]'
    );
    if (!button) return;

    const target = button.dataset.nav ?? button.dataset.scroll;
    if (!target) return;

    scrollToTarget(target);

    if (button.dataset.scroll === 'proyectos') {
      openRows(1);
      updateProjectList();
      updateSeasonProgress();
    }
  });
};