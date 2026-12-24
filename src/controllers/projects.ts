import { projects } from '../data';
import { state, setState, subscribe } from '../state';

export function closeList() {
  setState({ projectListOpen: false });
}

export const bindProjects = () => {
  const list = document.querySelector<HTMLElement>('[data-project-list]')!;
  const toggle = document.querySelector<HTMLButtonElement>('[data-open-projects]')!;
  const mobile = window.matchMedia('(max-width: 820px)');
  let rows = 0;
  const reveal = (count: number) => {
    if (count <= 0) return closeList();
    const first = list.querySelector<HTMLElement>('[data-project]')!;
    const gap = parseFloat(getComputedStyle(list).rowGap);
    const step = first.offsetHeight + gap;
    const limit = Math.min(list.scrollHeight, window.innerHeight - 160);
    rows = Math.min(count, Math.max(1, Math.ceil(limit / step)));
    const height = step * (rows + .42);
    const full = height >= limit;
    list.style.setProperty('--reveal', full ? '100dvh' : height + 'px');
    list.classList.toggle('full-open', full);
    if (!state.projectListOpen) setState({ projectListOpen: true });
  };

  subscribe(() => {
    if (!state.projectListOpen && rows) {
      rows = 0;
      list.scrollTop = 0;
      list.classList.remove('full-open');
      list.style.removeProperty('--reveal');
    } else if (state.projectListOpen && !rows) {
      reveal(mobile.matches ? projects.length : 1);
    }
  });
  window.addEventListener('resize', () => {
    if (state.projectListOpen) reveal(list.classList.contains('full-open') ? projects.length : rows);
  });
  toggle.addEventListener('click', event => {
    if (state.projectListOpen) return;
    const keyboard = event.detail === 0;
    reveal(mobile.matches || keyboard ? projects.length : 1);
    if (keyboard) list.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
  });
  list.addEventListener('focusin', event => {
    if ((event.target as HTMLElement).matches(':focus-visible')) reveal(projects.length);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.projectListOpen) {
      closeList();
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    const target = event.target as Node;
    if (state.projectListOpen && !list.contains(target) && !toggle.contains(target) && !(target as Element).closest(".stage")) closeList();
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
  let lastStep = -Infinity;
  window.addEventListener('wheel', event => {
    if (state.activeSection !== 'proyectos' || event.ctrlKey || Math.abs(event.deltaY) < 18) return;
    if (mobile.matches && !state.projectListOpen) return;
    const target = event.target as HTMLElement;
    const panel = target.closest('.project-cta');
    if (!rows && panel && panel.scrollHeight > panel.clientHeight) return;
    const down = event.deltaY > 0;
    if (!rows && !down) return;
    if (list.classList.contains('full-open') && (down || list.scrollTop > 0)) {
      if (!list.contains(target)) {
        event.preventDefault();
        list.scrollBy(0, event.deltaY);
      }
      return;
    }
    event.preventDefault();
    if (performance.now() - lastStep < 300) return;
    lastStep = performance.now();
    reveal(rows + (down ? 1 : -1));
  }, { passive: false });

  // Swipes on the character reveal rows. The description keeps native scrolling.
  let start: number | undefined;
  window.addEventListener('touchstart', event => {
    const target = event.target as HTMLElement;
    const onStage = target.closest('.stage');
    const onList = list.contains(target);
    start = state.activeSection === 'proyectos' && (onStage || (onList && list.scrollTop <= 0))
      ? event.touches[0]?.clientY : undefined;
  }, { passive: true });
  window.addEventListener('touchend', event => {
    if (start === undefined) return;
    const delta = start - event.changedTouches[0].clientY;
    start = undefined;
    if (list.classList.contains('full-open')) {
      if (delta <= -36) closeList();
      return;
    }
    if (Math.abs(delta) >= 36) reveal(rows + Math.sign(delta));
  }, { passive: true });
};
