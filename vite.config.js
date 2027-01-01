import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyRootImagesPlugin() {
  return {
    name: 'copy-root-images',
    closeBundle() {
      const rootDir = process.cwd();
      const distDir = path.join(rootDir, 'dist');
      for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
        if (entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name)) {
          fs.copyFileSync(path.join(rootDir, entry.name), path.join(distDir, entry.name));
        }
      }
      const assetsSrc = path.join(rootDir, 'assets');
      const assetsDest = path.join(distDir, 'assets');
      if (fs.existsSync(assetsSrc)) {
        fs.mkdirSync(assetsDest, { recursive: true });
        for (const file of fs.readdirSync(assetsSrc)) {
          fs.copyFileSync(path.join(assetsSrc, file), path.join(assetsDest, file));
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyRootImagesPlugin()],
  publicDir: false
});
