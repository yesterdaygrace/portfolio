import { startTransition } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import { FrostOverlay } from './components/FrostOverlay';

import './index.css';

// Landing and reload start at the top of Home; only a shared case-study link is kept.
history.scrollRestoration = 'manual';
if (!/^#\/?projects?\/./i.test(location.hash)) {
  history.replaceState(null, '', location.pathname + location.search);
}

// The app mounts after the tiles have inked in, so the hero's entrance is not hidden behind them.
const loader = document.getElementById('loader');
Promise.allSettled((loader?.getAnimations({ subtree: true }) ?? []).map((a) => a.finished)).then(() => {
  const root = createRoot(document.getElementById('root')!);
  // A transition lets React yield while building the page, instead of one long blocking task.
  startTransition(() =>
    root.render(
      <>
        <App />
        <FrostOverlay />
      </>,
    ),
  );
  if (!loader) return;
  loader.style.pointerEvents = 'none';
  loader.querySelector('b')?.animate({ opacity: 0 }, { duration: 240, fill: 'forwards' });
  const wipe = [...loader.querySelectorAll('i')].map((tile) =>
    tile.animate(
      { transform: ['scale(1)', 'scale(0)'] },
      { delay: Number(tile.dataset.wave) * 880, duration: 720, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' },
    ),
  );
  Promise.allSettled(wipe.map((a) => a.finished)).then(() => loader.remove());
});
