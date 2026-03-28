import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, breakpoints, colors }: Theme) => createStyles({
  root: {
    overflow: 'hidden',
    padding: `${spacing(2)}px ${spacing(3)}px`,
    [breakpoints.only('tabletL')]: {
      padding: `${spacing(2)}px ${spacing(4)}px`,
    },
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'nowrap',
    [breakpoints.down('tabletS')]: {
      margin: `0 -${spacing(1)}px`,
    },
  },
  drawerPaper: {
    background: colors.layout.backgroundSecondary,
    height: '100%',
    [breakpoints.up('tabletL')]: {
      width: 360,
    },
  },
  menuButton: {
    marginLeft: 0,
  },
  logo: {
    marginRight: spacing(5),
    [breakpoints.down('tabletS')]: {
      marginRight: spacing(4),
    },
  },
});

export default styles;
