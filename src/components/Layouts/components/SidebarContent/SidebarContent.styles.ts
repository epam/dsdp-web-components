import { createStyles, Theme } from '@material-ui/core';

const styles = ({
  spacing, colors, breakpoints,
}: Theme) => createStyles({
  root: {
    height: '100%',
  },
  sidebarContent: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  logo: {
    marginBottom: spacing(4),
    paddingTop: spacing(2),
    paddingBottom: spacing(2),
    [breakpoints.up('desktopS')]: {
      paddingTop: spacing(4),
      paddingBottom: spacing(4),
    },
    position: 'relative',
    '&:after': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      width: '100%',
      borderBottom: `2px solid ${colors.layout.divider300}`,
    },
  },
  navLinks: {
    flex: 0,
    [breakpoints.up('desktopS')]: {
      flexGrow: 1,
    },
  },
  registryName: {
    color: colors.navigation.topBar.title,
    marginTop: `-${spacing(2)}px`,
    marginBottom: spacing(1),
    padding: spacing(2),
  },
});

export default styles;
