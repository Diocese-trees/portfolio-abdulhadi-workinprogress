import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { readStorage } from './utils/security.js';
import { safeRun } from './utils/safeInit.js';
import './styles/tokens.css';
import './styles/global.css';

const VALID_THEMES = new Set(['light', 'dark', 'amoled']);

safeRun('bootstrap-theme', () => {
  const savedTheme = readStorage('ah_theme', 'dark');
  const initialTheme = VALID_THEMES.has(savedTheme) ? savedTheme : 'dark';
  document.documentElement.setAttribute('data-theme', initialTheme);
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
