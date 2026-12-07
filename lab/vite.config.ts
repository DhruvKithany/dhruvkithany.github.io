import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Single configurable base path: 2D site lives at domain root (/), 3D lab deploys to /lab/ or a subdomain
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/lab/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'zustand'],
          'vendor-3d': ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
