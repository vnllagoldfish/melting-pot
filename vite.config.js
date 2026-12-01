import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works from any folder or a GitHub Pages subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
});
