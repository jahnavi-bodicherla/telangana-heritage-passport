import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-heritage-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = path.resolve(__dirname);
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, {recursive: true});
          }

          for (const file of [
            'index.html',
            'explore.html',
            'quiz.html',
            'about.html',
            'style.css',
            'script.js',
          ]) {
            const srcFile = path.join(rootDir, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.join(distDir, file));
            }
          }

          const srcImages = path.join(rootDir, 'images');
          const distImages = path.join(distDir, 'images');
          if (fs.existsSync(srcImages)) {
            fs.cpSync(srcImages, distImages, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          explore: path.resolve(__dirname, 'explore.html'),
          quiz: path.resolve(__dirname, 'quiz.html'),
          about: path.resolve(__dirname, 'about.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
