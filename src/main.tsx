import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';

// Landing and reload start at the top of Home; only a shared case-study link is kept.
history.scrollRestoration = 'manual';
if (!/^#\/?projects?\/./i.test(location.hash)) {
  history.replaceState(null, '', location.pathname + location.search);
}

createRoot(document.getElementById('root')!).render(<App />);
