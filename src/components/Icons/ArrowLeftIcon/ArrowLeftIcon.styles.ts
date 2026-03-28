import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  icon: {
    height: spacing(4),
    '& svg': {
      fill: colors.icon.primary,
    },
  },
});

export default styles;
