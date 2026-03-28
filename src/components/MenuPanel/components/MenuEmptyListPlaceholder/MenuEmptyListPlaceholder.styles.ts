import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, breakpoints }: Theme) => createStyles({
  title: {
    marginTop: spacing(8),
    marginBottom: spacing(2),

    [breakpoints.down('tabletL')]: {
      marginTop: spacing(6),
    },
  },
  message: {
    marginBottom: spacing(2),
  },
  description: {
    color: colors.text.secondary,
  },
});

export default styles;
