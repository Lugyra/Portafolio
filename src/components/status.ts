import { t } from '../i18n';
export const StatusPanel = () => `
  <aside class="status-panel" aria-label="${t("Estado del portafolio")}">
    <p>${t("Estado: Online")}</p>
    <span data-fps-ms>-- FPS | --ms</span>
  </aside>
`;

export const BackgroundLayer = () => `
  <div class="background-layer" aria-hidden="true">
    <img src="./assets/backgrounds/lobby-energy-stadium.png" alt="">
    <img class="project-scene" alt="">
    <span class="background-vignette"></span>
  </div>
`;

export const initPerfMeter = () => {
  const el = document.querySelector<HTMLElement>('[data-fps-ms]');
  if (!el) return;

  const WINDOW = 30;
  const times: number[] = [];
  let last = 0;

  const tick = (now: number) => {
    if (last > 0) {
      const delta = now - last;
      times.push(delta);
      if (times.length > WINDOW) times.shift();

      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      const fps = Math.round(1000 / avg);
      const ms  = avg.toFixed(1);
      el.textContent = `${fps} FPS | ${ms}ms`;
    }
    last = now;
    window.requestAnimationFrame(tick);
  };

  window.requestAnimationFrame(tick);
};