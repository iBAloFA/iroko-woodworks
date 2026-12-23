import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Netlify exposes the primary site URL as URL (and deploy preview URLs as
// DEPLOY_PRIME_URL) during builds. VITE_SITE_URL is an explicit override.
const explicitSiteUrl = (
  process.env.VITE_SITE_URL ??
  process.env.URL ??
  process.env.DEPLOY_PRIME_URL ??
  ''
)
  .trim()
  .replace(/\/+$/, '');

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === 'serve' ? '/' : (process.env.VITE_BASE_PATH ?? '/iroko-woodworks/'),
  define: explicitSiteUrl
    ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(explicitSiteUrl) }
    : undefined,
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
}));
