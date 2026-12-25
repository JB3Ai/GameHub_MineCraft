import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {execSync} from 'child_process';
import {createHash} from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function collectSourceFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx|css|json)$/.test(entry.name) && !/\.test\.ts$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

function resolveBuildRef(): string {
  const envRef =
    process.env.VITE_BUILD_REF ||
    process.env.GITHUB_SHA ||
    process.env.COMMIT_SHA ||
    process.env.CF_PAGES_COMMIT_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA;
  if (envRef && envRef.trim()) {
    return envRef.trim().slice(0, 7);
  }

  try {
    const gitRef = execSync('git rev-parse --short=7 HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
    }).trim();
    if (gitRef) {
      return gitRef;
    }
  } catch {
    // Fall back to a deterministic source digest when no Git repository is present.
  }

  const root = path.resolve(__dirname);
  const inputs = [
    path.join(root, 'package.json'),
    path.join(root, 'index.html'),
    ...collectSourceFiles(path.join(root, 'src')),
  ]
    .filter((file) => fs.existsSync(file))
    .sort((a, b) => a.localeCompare(b));

  const hash = createHash('sha256');
  for (const file of inputs) {
    hash.update(path.relative(root, file));
    hash.update('\0');
    hash.update(fs.readFileSync(file));
    hash.update('\0');
  }
  return hash.digest('hex').slice(0, 7);
}

export default defineConfig(() => {
  const buildRef = resolveBuildRef();

  return {
    define: {
      __APP_BUILD_REF__: JSON.stringify(buildRef),
    },
    plugins: [
      react(),
      tailwindcss(),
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
