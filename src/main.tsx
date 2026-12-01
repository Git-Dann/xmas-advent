import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant-garamond/index.css';
import '@fontsource-variable/manrope/index.css';
import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/special-elite/400.css';
import '@fontsource/homemade-apple/400.css';
import '@fontsource/reenie-beanie/400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/screens.css';
import './styles/puzzles.css';
import { App } from './App';
import { installAudioUnlock } from './audio/engine';

installAudioUnlock();

// A tab left open across a deploy asks for code files that no longer exist. Reload once to pick up
// the new build instead of failing silently (guarded so a genuine outage cannot loop).
window.addEventListener('vite:preloadError', (event) => {
  try {
    const last = Number(sessionStorage.getItem('k25.reloaded') ?? 0);
    if (Date.now() - last < 30_000) return;
    sessionStorage.setItem('k25.reloaded', String(Date.now()));
  } catch {
    /* storage blocked: reload anyway */
  }
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Service worker: caches only the public app shell. Never API responses or media.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => undefined);
  });
}
