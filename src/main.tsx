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

// The app mounts after the loading line, so the hero's entrance is not hidden behind it.
const loader = document.getElementById('loader');
Promise.allSettled((loader?.firstElementChild?.getAnimations() ?? []).map((a) => a.finished)).then(() => {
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
  loader
    ?.animate({ opacity: 0 }, { duration: 600, easing: 'ease-in-out', fill: 'forwards' })
    .finished.then(() => loader.remove());
});
