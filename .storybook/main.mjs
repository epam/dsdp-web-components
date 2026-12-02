

import { join, dirname } from "path"
import { createRequire } from "module"

const require = createRequire(import.meta.url)

function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, 'package.json')))
}

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": ['@storybook/addon-themes'],
  "framework": {
    "name": getAbsolutePath('@storybook/react-vite'),
    "options": {}
  },
  async viteFinal(cfg) {
    const { default: tsconfigPaths } = await import('vite-tsconfig-paths');

    cfg.optimizeDeps = cfg.optimizeDeps || {};
    cfg.optimizeDeps.include = [
      ...(cfg.optimizeDeps.include || []),
      'acorn',
    ];
    cfg.css = cfg.css || {};
    cfg.css.lightningcss = { errorRecovery: true };
    cfg.css.preprocessorOptions = cfg.css.preprocessorOptions || {};
    cfg.css.preprocessorOptions.scss = {
      ...(cfg.css.preprocessorOptions.scss || {}),
      // Reduce Sass noise from third-party deps (Bootstrap 4)
      quietDeps: true,
      silenceDeprecations: [
        'import',
        'global-builtin',
        'color-functions',
        'abs-percent',
        'mixed-decls',
      ],
    };

    cfg.plugins = [
      ...(cfg.plugins || []),
      tsconfigPaths({
        projects: [
          './tsconfig.vite.json',
        ],
      }),
    ];

    cfg.resolve = cfg.resolve || {};
    cfg.resolve.alias = {
      ...(cfg.resolve.alias || {}),
    };

    return cfg;
  }
};
export default config;
