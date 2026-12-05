import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const PROD_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://api.web3forms.com https://formspree.io; object-src 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com https://formspree.io mailto:;";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: 'inject-prod-csp',
      transformIndexHtml(html) {
        if (command !== 'build') return html;
        return html.replace(
          '<meta name="theme-color"',
          `<meta http-equiv="Content-Security-Policy" content="${PROD_CSP}" />\n    <meta name="theme-color"`
        );
      },
    },
  ],
  base: './',
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
  server: { port: 5174, host: '127.0.0.1', cors: false },
}));
