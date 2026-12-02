import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
  // En desarrollo, Vite reenvía /api y /uploads a la API (mismo origen para la cookie de sesión).
  // Las pruebas extremo a extremo (e2e/) arrancan su propia API en otro puerto y la indican
  // con API_PROXY_TARGET; sin esa variable, la API de `npm run dev`.
  const apiUrl = loadEnv(mode, '.', 'API_PROXY_').API_PROXY_TARGET ?? 'http://localhost:3000';

  return {
    plugins: [react()],
    // Las variables VITE_* (p. ej., VITE_DEMO_LOGIN) se leen del .env de la raíz, el
    // mismo que usa la API. Vite solo pasa al navegador las que empiezan por VITE_.
    envDir: '..',
    server: {
      port: 5173,
      proxy: {
        '/api': apiUrl,
        '/uploads': apiUrl,
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./tests/setup.ts'],
      // Con toda la batería en marcha (más de 100 archivos a la vez), los tests que
      // rellenan formularios largos pasan de los 5 s por defecto aunque solos tarden ~2 s.
      testTimeout: 15000,
    },
  };
});
