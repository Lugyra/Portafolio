import { t } from '../i18n';
import { icon } from '../icons';
import { musicPlaylist } from '../data';

export const MusicPlayer = (): string => `
  <aside class="music-player" aria-label="${t('Reproductor de música')}">
    <div class="lisa-token" aria-hidden="true"><span>♪</span></div>
    <div class="track-copy">
      <p class="eyebrow">${t('Música del lobby')}</p>
      <strong data-track-title aria-live="polite">${t('Tu música local')}</strong>
      <span data-track-status>${t('Sin subir archivos')}</span>
    </div>
    <input type="file" data-local-files multiple accept="audio/*" hidden>
    <div class="music-actions">
      <button type="button" data-pick-files>${t('Elegir música')}</button>
      <a href="https://www.youtube.com/playlist?list=${musicPlaylist.id}" target="_blank"
         rel="noopener noreferrer">${t('Playlist de YouTube')} ↗</a>
    </div>
    <div class="local-controls" hidden>
      <audio preload="metadata"></audio>
      <div class="music-controls">
        <button data-audio-prev aria-label="${t('Canción anterior')}">${icon('skipBack')}</button>
        <button class="play" data-audio-play aria-label="${t('Reproducir música')}">${icon('play')}</button>
        <button data-audio-next aria-label="${t('Siguiente canción')}">${icon('skipForward')}</button>
      </div>
      <div class="time-row">
        <span data-time-current>0:00</span>
        <span data-time-duration>0:00</span>
      </div>
      <input class="range" data-audio-progress type="range" min="0" max="100" step="0.1"
        value="0" disabled aria-label="${t('Progreso de la canción')}">
      <div class="volume-row">
        <button data-mute aria-label="${t('Silenciar')}">${icon('volume')}</button>
        <input class="range" data-volume type="range" min="0" max="100" value="20"
          aria-label="${t('Volumen')}">
        <output data-level></output>
      </div>
    </div>
  </aside>
`;
