import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the Smart Fire Alert System frontend
export default defineConfig({
  plugins: [react()],
  // Allow DEMO_* (and VITE_*) so Login demo buttons can read configured credentials.
  envPrefix: ["VITE_", "DEMO_"],
  server: {
    port: 5173,
    open: true,
  },
});
