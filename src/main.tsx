import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { initTelegram } from './telegram/initTelegram';
import './styles/base.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element #root not found');

initTelegram();
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
