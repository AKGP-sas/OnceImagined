import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createApiApp } from '../server/app.js';

function expressApiPlugin() {
  return {
    name: 'express-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api', createApiApp());
    }
  };
}

export default defineConfig({
  plugins: [react(), expressApiPlugin()],
  server: {
    port: 5173
  }
});
