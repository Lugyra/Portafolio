import { t } from '../i18n';
import { icon } from '../icons';
import { state, setState, subscribe } from '../state';

const levelKey = 'victory-grid-volume';
const muteKey = 'victory-grid-muted';

function clock(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

export function initMusicPlayer() {
  const panel = document.querySelector<HTMLElement>('.music-player')!;
  const audio = panel.querySelector('audio')!;
  const files = panel.querySelector<HTMLInputElement>('[data-local-files]')!;
  const pick = panel.querySelector<HTMLButtonElement>('[data-pick-files]')!;
  const title = panel.querySelector<HTMLElement>('[data-track-title]')!;
  const status = panel.querySelector<HTMLElement>('[data-track-status]')!;
  const play = panel.querySelector<HTMLButtonElement>('[data-audio-play]')!;
  const prev = panel.querySelector<HTMLButtonElement>('[data-audio-prev]')!;
  const next = panel.querySelector<HTMLButtonElement>('[data-audio-next]')!;
  const seek = panel.querySelector<HTMLInputElement>('[data-audio-progress]')!;
  const volume = panel.querySelector<HTMLInputElement>('[data-volume]')!;
  const mute = panel.querySelector<HTMLButtonElement>('[data-mute]')!;
  let queue: File[] = [];
  let index = 0;
  let source = '';

  // Only preferences are persisted. The audio stays on the visitor's device.
  try {
    const level = Number(localStorage.getItem(levelKey) ?? 20);
    if (Number.isFinite(level) && level >= 0 && level <= 100) volume.value = String(level);
    audio.muted = localStorage.getItem(muteKey) === 'true';
  } catch { /* Storage may be disabled. */ }

  function updateVolume() {
    audio.volume = volume.valueAsNumber / 100;
    const silent = audio.muted || volume.valueAsNumber === 0;
    volume.style.setProperty('--fill', volume.value + '%');
    panel.querySelector('output')!.value = silent ? '0%' : volume.value + '%';
    mute.innerHTML = icon(silent ? 'volumeOff' : 'volume');
    mute.setAttribute('aria-label', silent ? t('Activar sonido') : t('Silenciar'));
    try {
      localStorage.setItem(levelKey, volume.value);
      localStorage.setItem(muteKey, String(audio.muted));
    } catch { /* Keep the in-memory settings. */ }
  }
  updateVolume();
  volume.oninput = () => { audio.muted = false; updateVolume(); };
  mute.onclick = () => {
    if (!volume.valueAsNumber) {
      volume.value = '20';
      audio.muted = false;
    } else audio.muted = !audio.muted;
    updateVolume();
  };

  function updateTime() {
    const valid = Number.isFinite(audio.duration) && audio.duration > 0;
    seek.disabled = !valid;
    seek.value = valid ? String(100 * audio.currentTime / audio.duration) : '0';
    seek.style.setProperty('--fill', seek.value + '%');
    panel.querySelector('[data-time-current]')!.textContent = clock(audio.currentTime);
    panel.querySelector('[data-time-duration]')!.textContent = clock(audio.duration);
  }
  audio.ontimeupdate = audio.ondurationchange = updateTime;
  seek.oninput = () => {
    if (!seek.disabled) audio.currentTime = audio.duration * seek.valueAsNumber / 100;
  };

  const canPlay = () => !document.hidden && state.activeSection === 'proyectos' && !state.projectListOpen;
  function start() {
    if (!canPlay()) return;
    void audio.play().catch(error => {
      if (error.name !== 'AbortError') status.textContent = t('No se pudo reproducir el archivo');
    });
  }
  function select(track: number, resume: boolean) {
    audio.pause();
    if (source) URL.revokeObjectURL(source);
    index = (track + queue.length) % queue.length;
    source = URL.createObjectURL(queue[index]);
    audio.src = source;
    title.title = title.textContent = queue[index].name;
    status.textContent = `${index + 1} / ${queue.length}`;
    updateTime();
    if (resume) start();
  }
  pick.onclick = () => files.click();
  files.onchange = () => {
    if (!files.files?.length) return;
    queue = Array.from(files.files);
    files.value = '';
    panel.querySelector<HTMLElement>('.local-controls')!.hidden = false;
    prev.disabled = next.disabled = queue.length < 2;
    select(0, false);
    if (window.matchMedia("(max-width: 820px)").matches) {
      panel.scrollIntoView({ block: "center" });
    }
  };
  prev.onclick = () => select(index - 1, !audio.paused);
  next.onclick = () => select(index + 1, !audio.paused);
  play.onclick = () => audio.paused ? start() : audio.pause();
  audio.onended = () => { if (index + 1 < queue.length) select(index + 1, true); };
  audio.onerror = () => { status.textContent = t('No se pudo reproducir el archivo'); };
  function sync() {
    if (!canPlay()) audio.pause();
    const playing = !audio.paused;
    play.innerHTML = icon(playing ? 'pause' : 'play');
    play.setAttribute('aria-label', playing ? t('Pausar música') : t('Reproducir música'));
    if (state.isPlaying !== playing) setState({ isPlaying: playing });
  }
  audio.onplay = audio.onpause = sync;
  const pauseIfHidden = () => { if (!canPlay()) audio.pause(); };
  subscribe(pauseIfHidden);
  document.addEventListener('visibilitychange', pauseIfHidden);
  window.addEventListener('pagehide', () => audio.pause());
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) audio.pause();
  }).observe(panel);
}
