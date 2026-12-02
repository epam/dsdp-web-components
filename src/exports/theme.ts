import { createTheme } from '@material-ui/core/styles';
import type { ThemeOptions as MuiThemeOptions } from '@material-ui/core/styles';
import createSpacing from '@material-ui/core/styles/createSpacing';
import type { Spacing } from '@material-ui/core/styles/createSpacing';
import type {
  ThemeColors, ThemeBorders, ThemeShadow, ThemeTypography, ThemeFlags, ThemeSizes,
} from '../types/theme';

declare module '@material-ui/core/styles' {
  interface Theme {
    spacing2: Spacing,
    colors: ThemeColors,
    borders: ThemeBorders,
    shadow: ThemeShadow,
    flags: ThemeFlags,
    sizes: ThemeSizes,
  }
  interface ThemeOptions {
    spacing2?: number,
    colors?: Partial<ThemeColors>,
    borders?: ThemeBorders,
    shadow?: ThemeShadow,
    flags?: ThemeFlags,
    sizes?: ThemeSizes,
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

const DEFAULT_SPACING2_UNIT = 8;

export const createMuiTheme = (options: MuiThemeOptions, ...args: object[]) => Object.assign(
  createTheme(options, ...args),
  { spacing2: createSpacing(options.spacing2 ?? DEFAULT_SPACING2_UNIT) },
);
