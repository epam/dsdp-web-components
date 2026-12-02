import { createStyles, Theme } from '@material-ui/core';

const sideBarWidth = 240;
const sideBarLargeWidth = 318;

const standardLayoutStyles = ({
  spacing, breakpoints, colors, borders, shadow,
}: Theme) => createStyles({
  main: {
    [breakpoints.up('desktopS')]: {
      background: colors.layout.backgroundSecondary,
      padding: `0 ${spacing(6)}px ${spacing(3)}px 0`,
    },
  },
  body: {
    background: colors.layout.backgroundPrimary,
    [breakpoints.up('desktopS')]: {
      borderRadius: borders.radius3,
      boxShadow: shadow.dropShadow400,
      paddingTop: spacing(6),
      paddingBottom: spacing(6),
    },
    paddingTop: spacing(3),
    paddingBottom: spacing(3),
    minHeight: `calc(100vh - ${spacing(13)}px)`,
  },
  h1: {
    color: colors.text.accent,
  },
  sidebar: {
    width: sideBarWidth,
    height: `calc(100vh - ${spacing(3)}px)`,
    position: 'fixed',
    [breakpoints.up('desktopL')]: {
      width: sideBarLargeWidth,
    },
  },
  link: {
    lineHeight: 0,
    [breakpoints.down('desktopS')]: {
      padding: `${spacing(0.5)}px ${spacing(0)}px`,
    },
    [breakpoints.up('desktopS')]: {
      marginBottom: spacing(4),
    },
  },
  content: {
    [breakpoints.between('desktopS', 'desktopL')]: {
      width: `calc(100% - ${sideBarWidth}px)`,
      marginLeft: sideBarWidth,
    },
    [breakpoints.up('desktopL')]: {
      width: `calc(100% - ${sideBarLargeWidth}px)`,
      marginLeft: sideBarLargeWidth,
    },
  },
  title: {
    marginBottom: spacing(6),
    color: colors.text.accent,
  },
  linkTitle: {
    color: colors.text.accent,
  },
  description: {
    color: colors.text.secondary,
    width: spacing(100),
    marginTop: spacing(3),

    [breakpoints.down('tabletL')]: {
      width: '100%',
      marginTop: spacing(2),
      color: colors.text.secondary,
    },
  },
  backIcon: {
    '& a': {
      maxHeight: '100%',
    },
  },
  errorBanner: {
    marginTop: spacing(6),
    marginBottom: spacing(3),
    maxWidth: spacing(100),
    '& [class*="FlashMessage-icon"]': {
      color: colors.additional.red500,
      width: spacing(4),
      height: spacing(4),
    },
  },
});

export type StandardLayoutClassKey = keyof ReturnType<typeof standardLayoutStyles>;
export default standardLayoutStyles;
