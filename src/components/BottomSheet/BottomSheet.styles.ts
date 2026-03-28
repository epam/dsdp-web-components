import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, breakpoints }: Theme) => createStyles({
  root: {
    '& [data-rsbs-overlay]': {
      [breakpoints.up('tabletS')]: {
        width: spacing(80),
        marginLeft: 'auto',
        marginRight: 'auto',
      },
    },
    '& [data-rsbs-backdrop]': {
      backdropFilter: 'blur(3px)',
    },
  },
});

export default styles;
