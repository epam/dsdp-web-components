const { builders } = require('./eslint-base-config');

const mainConfig = {
  root: true,
  ...builders.base(),
  overrides: [],

  ignorePatterns: [
    ...builders.baseIgnorePatterns(),
    'dist',
    'storybook-static',
    'src/setupTests.jsx',
    'FileService.ts',
  ],

  // extends: ['plugin:storybook/recommended']
};

mainConfig.overrides.push({
  files: ['*.json'],
  ...builders.json(),
});

const reactConfig = builders.reactTypescript({
  baseDir: __dirname,
  importExtensionsExplicit: ['styles', 'svg', 'png'], // TODO: check styles
  tsConfigFilename: 'tsconfig.eslint.json',
});
const reactTestsConfig = {
  files: ['src/**/__tests__/**'],
  ...builders.reactTests(),
};
reactConfig.overrides = [
  reactTestsConfig,
];
reactConfig.overrides.push({
  files: ['src/**/storybook/**'],
  ...builders.storybook(),
});

mainConfig.overrides.push({
  files: ['*.ts', '*.tsx'],
  ...reactConfig,
});

module.exports = mainConfig;
