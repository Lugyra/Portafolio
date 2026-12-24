import { t } from './i18n';
import { state } from './state';
import type { MissionProgress } from './types';

export const getMissionProgress = (): MissionProgress[] => {
  const projectOpened   = state.projectListOpen || state.selectedProject > 0;
  const projectSwitched = state.selectedProject > 0;
  const profileVisited  = state.visitedSections.has('who-i-am');
  const avatarChanged   = state.selectedAvatar > 0;
  const careerVisited   = state.visitedSections.has('carrera');
  const misionesVisited = state.visitedSections.has('misiones');
  const musicPlaying    = state.isPlaying;
  const allSections     = state.visitedSections.size >= 4;
  const repoClicked     = state.repoClicked;
  const demoClicked     = state.demoClicked;

  const make = (
    key: string,
    phase: string,
    title: string,
    description: string,
    actionLabel: string,
    target: import('./types').SectionId,
    value: number,
    label: string,
    xpReward: string,
  ): MissionProgress => {
    const wasCompleted  = state.completedMissions.has(key);
    const isNowComplete = value >= 100;
    const justCompleted = isNowComplete && !wasCompleted;
    return { key, phase, title, description, actionLabel, target, value, label, xpReward, completed: isNowComplete, justCompleted };
  };

  return [
    make(
      'projects',
      t('Fase 1 · Reconocimiento'),
      t('Abrir lista de proyectos'),
      t('Despliega el menú flotante haciendo scroll o presionando el botón en la pantalla de Proyectos.'),
      t('Ver proyectos'),
      'proyectos',
      projectOpened ? 100 : 55,
      projectOpened ? t('Lista abierta') : t('Pendiente'),
      '+2,500 XP',
    ),
    make(
      'project-switch',
      t('Fase 1 · Reconocimiento'),
      t('Seleccionar un proyecto'),
      t('Haz clic en cualquier tarjeta de la lista flotante para cambiar el proyecto activo.'),
      t('Explorar proyectos'),
      'proyectos',
      projectSwitched ? 100 : 30,
      projectSwitched ? t('Proyecto elegido') : t('Sin seleccionar'),
      '+3,000 XP',
    ),
    make(
      'repo-click',
      t('Fase 1 · Reconocimiento'),
      t('Ver el repositorio de un proyecto'),
      t('Haz clic en "Ver Proyecto" para abrir el repositorio de GitHub de cualquier proyecto del portafolio.'),
      t('Ver repo'),
      'proyectos',
      repoClicked ? 100 : 20,
      repoClicked ? t('Repo visitado') : t('Sin abrir'),
      '+2,000 XP',
    ),
    make(
      'demo-click',
      t('Fase 1 · Reconocimiento'),
      t('Ver la demo en vivo de un proyecto'),
      t('Cambia a la pestaña "Demo" y haz clic en "Ver Demo" para explorar un proyecto desplegado en producción.'),
      t('Ver demo'),
      'proyectos',
      demoClicked ? 100 : 20,
      demoClicked ? t('Demo visitada') : t('Sin abrir'),
      '+2,000 XP',
    ),
    make(
      'who',
      t('Fase 2 · Identidad'),
      t('Leer Who I Am'),
      t('Visita la sección de perfil para conocer al desarrollador detrás del portafolio.'),
      t('Ver perfil'),
      'who-i-am',
      profileVisited ? 100 : 35,
      profileVisited ? t('Perfil leído') : t('Sin revisar'),
      '+2,000 XP',
    ),
    make(
      'avatar',
      t('Fase 2 · Identidad'),
      t('Cambiar de avatar'),
      t('Selecciona la skin alterna en la taquilla del portafolio para descubrir al desarrollador real.'),
      t('Ir a skins'),
      'who-i-am',
      avatarChanged ? 100 : 50,
      avatarChanged ? t('Skin alterna activa') : t('Boltrex activo'),
      '+1,500 XP',
    ),
    make(
      'career',
      t('Fase 3 · Ruta'),
      t('Revisar Mi Camino a Unreal'),
      t('Explora la sección de carrera: línea de tiempo educativa, tech stack y estadísticas de GitHub en vivo.'),
      t('Ver carrera'),
      'carrera',
      careerVisited ? 100 : 25,
      careerVisited ? t('Ruta explorada') : t('Bloqueada'),
      '+2,500 XP',
    ),
    make(
      'misiones',
      t('Fase 3 · Ruta'),
      t('Visitar la pantalla de Misiones'),
      t('Llega a esta pantalla para ver tu progreso de temporada y las misiones activas.'),
      t('Ver misiones'),
      'misiones',
      misionesVisited ? 100 : 0,
      misionesVisited ? t('Misiones abiertas') : t('No visitada'),
      '+1,000 XP',
    ),
    make(
      'music',
      t('Fase 4 · Ambiente'),
      t('Reproducir la música del lobby'),
      t('Activa el reproductor integrado y deja que la playlist ambie tu experiencia.'),
      t('Ir al lobby'),
      'proyectos',
      musicPlaying ? 100 : 20,
      musicPlaying ? t('Playlist activa') : t('Silencio'),
      '+1,000 XP',
    ),
    make(
      'explorer',
      t('Fase 4 · Maratón'),
      t('Explorador completo'),
      t('Visita las cuatro secciones del portafolio: Proyectos, Who I Am, Misiones y Carrera.'),
      t('Explorar todo'),
      'proyectos',
      allSections ? 100 : Math.round((state.visitedSections.size / 4) * 100),
      allSections ? t('¡Todo explorado!') : `${state.visitedSections.size}/4 ${t('secciones')}`,
      '+5,000 XP',
    ),
  ];
};

export const getMissionAverage = () => {
  const missions = getMissionProgress();
  return Math.round(missions.reduce((total, mission) => total + mission.value, 0) / missions.length);
};