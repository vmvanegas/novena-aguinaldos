import { defineConfig } from 'vite';

// base relativa: el sitio funciona en la raíz de un dominio o en un subdirectorio
// (por ejemplo, GitHub Pages) sin cambiar rutas.
export default defineConfig({
  base: './',
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
