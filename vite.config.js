import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes every asset path relative, so the built site works on
// GitHub Pages whether it lives at gardanier22.github.io or
// gardanier22.github.io/<repo-name>/ — no config change needed.
export default defineConfig({
  base: './',
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(
      new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    ),
  },
  server: { port: 5173, open: true },
});
