import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { registerServiceWorker } from './lib/offline';
import './styles/legacy.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/home.css';
import './styles/route.css';
import './styles/player.css';
import './styles/ask.css';
import './styles/me.css';
import './styles/library.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

registerServiceWorker();
