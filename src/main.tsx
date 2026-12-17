import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { registerServiceWorker } from './lib/offline';
import './styles/base.css';
import './styles/shell.css';
import './styles/home.css';
import './styles/route.css';
import './styles/player.css';
import './styles/diagram.css';
import './styles/ask.css';
import './styles/me.css';
import './styles/library.css';
import './styles/workshop.css';
import './styles/more.css';
import './styles/flow.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

registerServiceWorker();
