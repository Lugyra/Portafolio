import type { ProfilePanel, SectionId, AppState } from '../types';

export const state: AppState = {
  activeSection: 'proyectos',
  selectedProject: 0,
  exploredProjects: new Set<number>(),
  selectedAvatar: 1,
  visitedSections: new Set<SectionId>(['proyectos']),
  isPlaying: false,
  projectListOpen: false,
  projectRowsVisible: 0,
  profilePanels: {} as Record<number, ProfilePanel>,
  completedMissions: new Set<string>(),
  projectTab: 'repo',
  repoClicked: false,
  demoClicked: false,
};