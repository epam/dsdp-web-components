

import { join, dirname } from "path"

/**
* This function is used to resolve the absolute path of a package.
* It is needed in projects that use Yarn PnP or are set up within a monorepo.
*/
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
    cfg.optimizeDeps.esbuildOptions = cfg.optimizeDeps.esbuildOptions || {};
    cfg.optimizeDeps.esbuildOptions.external = [
      ...(cfg.optimizeDeps.esbuildOptions.external || []),
      '@storybook/global',
      'storybook/internal/csf',
    ];

    cfg.css = cfg.css || {};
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
          '../web-components/tsconfig.json',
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
