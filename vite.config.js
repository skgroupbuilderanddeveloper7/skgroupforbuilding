import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Gallery auto-discovery: every photo/video placed in public/images (any sub-folder)
 * appears in the Gallery on the "Why Choose Us" page. No code change needed.
 */
function galleryMedia() {
  const id = 'virtual:gallery-media';
  const resolved = '\0' + id;
  const dir = path.resolve('public/images');
  const MEDIA = /\.(jpe?g|png|webp|gif|avif|mp4|webm|mov|m4v)$/i;
  const VIDEO = /\.(mp4|webm|mov|m4v)$/i;
  const walk = (d, base = '') => {
    if (!fs.existsSync(d)) return [];
    return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name), `${base}${e.name}/`) : MEDIA.test(e.name) ? [`${base}${e.name}`] : []
    );
  };
  return {
    name: 'gallery-media',
    resolveId(source) { if (source === id) return resolved; },
    load(source) {
      if (source !== resolved) return;
      const files = walk(dir)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((f) => ({
          name: f,
          type: VIDEO.test(f) ? 'video' : 'image',
          src: '/images/' + f.split('/').map(encodeURIComponent).join('/'),
        }));
      return `export default ${JSON.stringify(files)};`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      const refresh = (file) => {
        if (!path.resolve(file).startsWith(dir)) return;
        const mod = server.moduleGraph.getModuleById(resolved);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

export default defineConfig({ plugins: [react(), galleryMedia()] });
