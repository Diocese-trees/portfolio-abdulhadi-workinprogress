import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { readStorage } from './utils/security.js';
import { safeRun } from './utils/safeInit.js';
import './styles/tokens.css';
import './styles/global.css';

const VALID_THEMES = new Set(['light', 'dark', 'amoled']);

// Synchronous pre-mount theme & direction application to prevent polarity flicker
safeRun('bootstrap-theme', () => {
  const savedTheme = readStorage('ah_theme', 'dark');
  const initialTheme = VALID_THEMES.has(savedTheme) ? savedTheme : 'dark';
  document.documentElement.setAttribute('data-theme', initialTheme);

  const savedLang = readStorage('ah_lang', 'en');
  const initialLang = savedLang === 'ur' ? 'ur' : 'en';
  document.documentElement.lang = initialLang;
  document.documentElement.dir = initialLang === 'ur' ? 'rtl' : 'ltr';
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
