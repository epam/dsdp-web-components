import type {
  ThemeColors, ThemeBorders, ThemeShadow, ThemeTypography, ThemeFlags,
} from '../types/theme';

declare module '@material-ui/core/styles' {
  interface Theme {
    colors: ThemeColors,
    borders: ThemeBorders,
    shadow: ThemeShadow,
    flags: ThemeFlags,
  }
  interface ThemeOptions {
    colors?: Partial<ThemeColors>,
    borders?: ThemeBorders,
    shadow?: ThemeShadow,
    flags?: ThemeFlags,
  }
}

declare module '@material-ui/core/styles/createTypography' {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  interface Typography extends ThemeTypography {}
}

declare module '@material-ui/core/styles/createBreakpoints' {
  interface BreakpointOverrides {
    // xs: false; // removes the `xs` breakpoint
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true;
    tabletS: true;
    tabletL: true;
    desktopS: true;
    desktopL: true;
    desktopMax: true;
  }
}

export { createTheme as createMuiTheme } from '@material-ui/core/styles';
