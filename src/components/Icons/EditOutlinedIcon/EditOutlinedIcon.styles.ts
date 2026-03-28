import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  editIcon: {
    '& path': {
      fill: colors.icon.primary,
    },
    '&:hover': {
      '& path': {
        fill: colors.text.primary,
      },
    },
  },
});

export default styles;
