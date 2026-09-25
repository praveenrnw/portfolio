import { portfolioData } from './data/portfolioData.js';
import { themeManager } from './core/themeManager.js';
import { mountRoot, renderSections } from './core/renderer.js';
import { startLightning } from './core/lightning.js';

async function boot() {
  const root = mountRoot('#app');
  // load initial theme — `?theme=neo-dark` (or neo) brings back the older looks
  const themes = ['pro', 'neo-dark', 'neo'];
  const requested = new URLSearchParams(location.search).get('theme');
  const theme = themes.includes(requested) ? requested : 'pro';
  await themeManager.setTheme(theme);
  const comps = themeManager.getComponents();

  // start lightning background effect (the pro theme stays calm)
  if (theme !== 'pro') startLightning();

  // render all sections
  renderSections(root, comps, portfolioData);

  // If the data requests a skeuomorphic hero, mark the site-root so tiles can adopt the same style
  try {
    if (portfolioData && portfolioData.hero && portfolioData.hero.variant === 'skeuo') {
      root.classList.add('skeuo');
    } else {
      root.classList.remove('skeuo');
    }
  } catch (e) {
    /* ignore */
  }

  // wire header theme toggle
  const toggle = document.getElementById('theme-toggle');

  // any [data-game] button (header icons, Playground tiles) opens its game in a full-screen overlay
  let overlay = null;
  let stopFn = null;
  let opener = null;

  const closeArcade = () => {
    if (!overlay) return;
    if (stopFn) stopFn();
    overlay.remove();
    overlay = null;
    stopFn = null;
    if (opener) opener.focus();
    opener = null;
  };

  const openArcade = async (modPath, trigger) => {
    closeArcade();
    opener = trigger;
    overlay = document.createElement('div');
    overlay.className = 'arcade-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', trigger.dataset.label || trigger.textContent.trim() || 'Game');
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'arcade-overlay-close';
    closeBtn.textContent = '✖ Close';
    closeBtn.addEventListener('click', closeArcade);
    const host = document.createElement('div');
    host.className = 'arcade-overlay-host';
    overlay.appendChild(closeBtn);
    overlay.appendChild(host);
    document.body.appendChild(overlay);
    closeBtn.focus();
    const current = overlay;
    const mod = await import(modPath);
    // the overlay may have been closed while the module was loading
    if (overlay === current) stopFn = mod.mountArcade(host);
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-game]');
    if (trigger) openArcade(trigger.dataset.game, trigger);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArcade();
  });
  if (toggle) {
    toggle.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!pressed));
      btn.animate([
        { transform: 'translateY(0) rotate(0)' },
        { transform: 'translateY(-6px) rotate(-2deg)' },
        { transform: 'translateY(0) rotate(0)' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      // toggle Hero particles game mode
      if (!btn.dataset.gameActive) {
        // start game
        const mod = await import('./games/heroParticles.js');
        btn.dataset.gameActive = '1';
        btn.textContent = 'Exit Game Mode';
        // start collect game on the hero section (simple mode: no UI/timer)
        btn._stopGame = mod.startGame(document.querySelector('.neo-hero'), { simple: true });
      } else {
        // stop game
        btn.dataset.gameActive = '';
        btn.textContent = 'Enter Game Mode (Coming Soon)';
        if (btn._stopGame) btn._stopGame();
        btn._stopGame = null;
      }
    });
  }

  // listen for future theme changes and re-render
  themeManager.onThemeChange(() => {
    const comps = themeManager.getComponents();
    renderSections(root, comps, portfolioData);
    try {
      if (portfolioData && portfolioData.hero && portfolioData.hero.variant === 'skeuo') {
        root.classList.add('skeuo');
      } else {
        root.classList.remove('skeuo');
      }
    } catch (e) { /* ignore */ }
  });
}

boot().catch((err) => console.error(err));
