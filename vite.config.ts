import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Inlines the compiled CSS bundle into dist/index.html in production builds
      // to eliminate 100% of render-blocking stylesheet network requests.
      {
        name: 'inline-production-css',
        apply: 'build',
        enforce: 'post',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const htmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(htmlPath)) {
            return;
          }
          let html = fs.readFileSync(htmlPath, 'utf8');
          const linkRegex = /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g;
          let replaced = false;
          html = html.replace(linkRegex, (match, href: string) => {
            const relHref = href.startsWith('/') ? href.slice(1) : href;
            const cssPath = path.join(distDir, relHref);
            if (!fs.existsSync(cssPath)) {
              return match;
            }
            const css = fs.readFileSync(cssPath, 'utf8');
            replaced = true;
            return `<style>${css}</style>`;
          });
          if (replaced) {
            fs.writeFileSync(htmlPath, html, 'utf8');
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
