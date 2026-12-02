import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, breakpoints, colors }: Theme) => createStyles({
  root: {
    '& [data-rsbs-overlay]': {
      [breakpoints.down('tabletS')]: {
        maxWidth: spacing(80),
        marginLeft: 'auto',
        marginRight: 'auto',
      },
      [breakpoints.up('tabletS')]: {
        width: spacing(80),
        marginLeft: 'auto',
        marginRight: 'auto',
      },
    },
    '& [data-rsbs-backdrop]': {
      backdropFilter: 'blur(3px)',
      backgroundColor: colors.base.blueTransparent300,
      opacity: 0.8,
    },
  },
});

export default styles;
