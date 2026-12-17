import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Root } from './app/Root';
import { initTelegram } from './telegram/initTelegram';
import './styles/base.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Root element #root not found');

initTelegram();
createRoot(root).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
