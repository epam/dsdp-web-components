import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors, breakpoints }: Theme) => createStyles({
  logo: {
    '& div': {
      display: 'flex',
      height: spacing(8),
      width: spacing(25),
      justifyContent: 'center',
      alignItems: 'center',

      '& svg': {
        height: spacing(8),
        width: spacing(25),
        // fill: colors.pageElements.logo.enabled.fill,
        '& path': {
          // fill: colors.pageElements.logo.enabled.fill,
        },
      },
    },
  },
  appTitle: {
    marginLeft: spacing(2),
    flex: 1,
    color: colors.navigation.logoLink.name,
    [breakpoints.down('tabletS')]: {
      marginLeft: spacing(1),
    },
  },
});

export default styles;
