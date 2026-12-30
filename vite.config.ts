import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/**
 * デプロイ先のベースパス（例: GitHub Pagesの "/repo-name/"、ルート "/"、相対パス "./"）を正規化する。
 * 環境変数 VITE_BASE_PATH が未指定または空の場合は "/" を返す。
 * FTP等のサブディレクトリ配置向けに "./"（または "."）が指定された場合は相対パス "./" をそのまま返す。
 */
function resolveBasePath(rawBasePath?: string): string {
  const trimmed = (rawBasePath ?? '').trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  if (trimmed === '.' || trimmed === './') {
    return './';
  }
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

export default defineConfig(() => {
  const base = resolveBasePath(process.env.VITE_BASE_PATH);

  return {
    base,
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
      // GitHub Pages 公開時に Jekyll 無効化 (.nojekyll) と SPA フォールバック (404.html) を自動生成する。
      {
        name: 'github-pages-static-artifacts',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          try {
            const nojekyllPath = path.resolve(distDir, '.nojekyll');
            fs.writeFileSync(nojekyllPath, '', 'utf-8');

            const indexPath = path.resolve(distDir, 'index.html');
            const fallback404Path = path.resolve(distDir, '404.html');
            if (fs.existsSync(indexPath)) {
              fs.copyFileSync(indexPath, fallback404Path);
            }
          } catch (artifactError) {
            const detail =
              artifactError instanceof Error ? artifactError.message : String(artifactError);
            throw new Error(`GitHub Pages 向け静的ファイルの生成に失敗しました: ${detail}`);
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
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
