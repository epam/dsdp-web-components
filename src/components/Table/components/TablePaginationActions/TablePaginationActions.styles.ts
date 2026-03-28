import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, breakpoints }: Theme) => createStyles({
  root: {
    flexShrink: 0,
    padding: `0 ${spacing(2)}px`,
    [breakpoints.down('tabletL')]: {
      padding: 0,
    },
  },
  button: {
    color: colors.text.primary,
    marginLeft: spacing(1),
    marginRight: spacing(1),

    [breakpoints.down('tabletL')]: {
      marginRight: 0,
    },
  },
  firstPage: {
    [breakpoints.down('tabletL')]: {
      display: 'none',
    },
  },
  lastPage: {
    [breakpoints.down('tabletL')]: {
      display: 'none',
    },
  },
});

export default styles;
