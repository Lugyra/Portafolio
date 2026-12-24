import { state } from './src/state';
import { navItems, projects, avatars } from './src/data';
import { language } from './src/i18n';
import './src/styles/base.css';
import './src/styles/career.css';
import './src/styles/lobby.css';
import './src/styles/missions.css';
import './src/styles/musicplayer.css';
import './src/styles/nav.css';
import './src/styles/profile.css';
import './src/styles/status.css';
import { renderApp } from './src/components/app';
import { bootApp } from './src/controllers';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing #root mount element');
}

document.documentElement.lang = language;
const saved = history.state;
if (saved?.section && navItems.some(item => item.id === saved.section)) {
  state.activeSection = saved.section;
  state.visitedSections = saved.visited;
  if (saved.explored instanceof Set) state.exploredProjects = saved.explored;
  state.completedMissions = saved.missions;
  state.profilePanels = saved.panels;
  state.repoClicked = saved.repoClicked;
  state.demoClicked = saved.demoClicked;
  if (projects[saved.project]) state.selectedProject = saved.project;
  if (avatars[saved.avatar]) state.selectedAvatar = saved.avatar;
  if (saved.tab === 'demo') state.projectTab = 'demo';
  history.replaceState(null, '');
}
renderApp(root);
bootApp();