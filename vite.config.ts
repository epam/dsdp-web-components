import {coverageConfigDefaults, defineConfig} from 'vitest/config';

import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import {resolve} from 'path';

export default defineConfig({
  plugins: [react(), svgr()],
  build: {
    outDir: 'build', // CRA's default build output
  },
  define: {
    global: 'window',
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/setupTests.jsx',
    server: {
      deps: {
        inline: [
          'reapop',
          'react-transition-group',
          '@material-ui/core/styles',
          '@material-ui/core',
        ],
      },
    },
    coverage: {
      all: true,
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/build/**', '**/storybook/**', '*.stories.tsx', '**/*.styles.ts', ...coverageConfigDefaults.exclude],
      reporter: ['lcovonly', 'text-summary']
    }
  },
  resolve: {
    tsconfigPaths: true,
    // This is still important for monorepos
    dedupe: ['react', 'react-dom'],
    alias: {
      '#web-components': resolve(__dirname, 'src'),
      '#shared': resolve(__dirname, '../shared/src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'mixed-decls', 'abs-percent'],
      },
    },
  },
});
