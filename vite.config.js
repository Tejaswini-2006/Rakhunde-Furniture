import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('preload-helper')) {
            return 'react-vendor';
          }
          if (!id.includes('node_modules')) return undefined;
          if (
            id.includes('/three/') ||
            id.includes('\\three\\') ||
            id.includes('/@react-three/') ||
            id.includes('\\@react-three\\') ||
            id.includes('three-stdlib') ||
            id.includes('three-mesh-bvh') ||
            id.includes('troika-three-text')
          ) {
            return 'three-vendor';
          }
          if (id.includes('/gsap/') || id.includes('\\gsap\\')) {
            return 'gsap-vendor';
          }
          if (
            id.includes('/react/') ||
            id.includes('\\react\\') ||
            id.includes('/react-dom/') ||
            id.includes('\\react-dom\\') ||
            id.includes('/scheduler/') ||
            id.includes('\\scheduler\\')
          ) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
