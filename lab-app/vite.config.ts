import fs from 'fs';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function serveParentPortfolioMiddleware(parentRoot: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const fullUrl = req.url || '/';
    const qIdx = fullUrl.indexOf('?');
    const rawUrl = qIdx >= 0 ? fullUrl.slice(0, qIdx) : fullUrl;
    const query = qIdx >= 0 ? fullUrl.slice(qIdx) : '';

    // Redirect /lab (no trailing slash) -> /lab/ cleanly so Vite SPA + relative assets resolve
    if (rawUrl === '/lab') {
      res.statusCode = 302;
      res.setHeader('Location', `/lab/${query}`);
      res.end();
      return;
    }

    // Everything under /lab/ belongs to the 3D SPA
    if (rawUrl.startsWith('/lab/')) {
      next();
      return;
    }

    let relPath = decodeURIComponent(rawUrl);
    if (relPath === '/' || relPath === '') relPath = '/index.html';

    let filePath = path.resolve(parentRoot, `.${relPath}`);
    if (!filePath.startsWith(parentRoot)) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      if (!rawUrl.endsWith('/')) {
        res.statusCode = 302;
        res.setHeader('Location', `${rawUrl}/${query}`);
        res.end();
        return;
      }
      filePath = path.join(filePath, 'index.html');
    }

    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      next();
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    fs.createReadStream(filePath).pipe(res);
  };
}

function parentPortfolioPlugin(): Plugin {
  const parentRoot = path.resolve(__dirname, '..');
  return {
    name: 'serve-parent-2d-portfolio',
    configureServer(server) {
      server.middlewares.use(serveParentPortfolioMiddleware(parentRoot));
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveParentPortfolioMiddleware(parentRoot));
    },
  };
}

// Single configurable base path: 2D site lives at domain root (/), 3D lab deploys to /lab/ or a subdomain
export default defineConfig({
  plugins: [react(), parentPortfolioPlugin()],
  base: process.env.VITE_BASE_PATH || '/lab/',
  build: {
    outDir: '../lab',
    emptyOutDir: true,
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
