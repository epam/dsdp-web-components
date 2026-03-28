import { withThemeFromJSXProvider } from '@storybook/addon-themes';
import { CssBaseline, ThemeProvider } from '@material-ui/core';

import { OSDefaultLight } from '../src/styles/themes';
import createBreakpoints from '../src/styles/createBreakpoints';
import { createMuiTheme } from '../src/exports/theme';

const breakpoints = createBreakpoints({
  values: {
    xs: 0,
    mobile: 320,
    tabletS: 632,
    tabletL: 960,
    desktopS: 1260,
    desktopL: 1548,
    desktopMax: 1842,
  },
});

const OSDefaultLightTheme = {
  themeName: 'OS Default Light',
  typography: OSDefaultLight.typography,
  breakpoints,
  palette: {
    background: {
      default: OSDefaultLight.colors.layout.backgroundPrimary,
    },
    text: {
      primary: OSDefaultLight.colors.text.primary,
    },
  },
  colors: OSDefaultLight.colors,
  borders: OSDefaultLight.borders,
  shadow: OSDefaultLight.shadow,
  flags: OSDefaultLight.flags,
  spacing: (number) => number * 6,
  overrides: {
    MuiCssBaseline: {
      '@global': {
        '@font-face': [...OSDefaultLight.fonts],
      },
    },
    MuiPaper: {
      elevation4: {
        boxShadow: 'none',
      },
    },
  },
};

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
}

export const decorators = [withThemeFromJSXProvider({
  themes: {
    OSDefaultLight: createMuiTheme(OSDefaultLightTheme),
  },
  defaultTheme: 'OSDefaultLight',
  Provider: ThemeProvider,
  GlobalStyles: CssBaseline,
})];
