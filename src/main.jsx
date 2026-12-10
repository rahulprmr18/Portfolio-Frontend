import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global tokens + reset first, so component modules layer on top of them.
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// A hello for anyone who opens DevTools.
console.log(
  '%c👋 Hey, curious developer!%c\nThis site is hand-built with React + Vite: no UI kits, no animation libraries.\nMore of my code: https://github.com/rahulprmr18',
  'font: 700 15px/1.6 system-ui; color: #ff5b2e',
  'font: 13px/1.6 system-ui',
);
