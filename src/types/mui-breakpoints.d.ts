import '@material-ui/core/styles/createBreakpoints';
import type { GridSize } from '@material-ui/core/Grid';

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

declare module '@material-ui/core/Grid' {
  interface GridProps {
    mobile?: GridSize;
    tabletS?: GridSize;
    tabletL?: GridSize;
    desktopS?: GridSize;
    desktopL?: GridSize;
    desktopMax?: GridSize;
  }
}
