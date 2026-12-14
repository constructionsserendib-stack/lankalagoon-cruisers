import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname ?? path.dirname(fileURLToPath(import.meta.url));
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': import.meta.dirname ?? path.dirname(fileURLToPath(import.meta.url)),
      },
    },
    server: {
      host: '0.0.0.0',
      port:
        Number(process.env.DEFAULT_APP_PORT) ||
        (process.env.NGINX_PORT ? 3000 : Number(process.env.PORT) || 3000),
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: '0.0.0.0',
      port:
        Number(process.env.DEFAULT_APP_PORT) ||
        (process.env.NGINX_PORT ? 3000 : Number(process.env.PORT) || 3000),
      allowedHosts: true as const,
    },
  };
});
