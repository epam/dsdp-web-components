import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  icon: {
    display: 'flex',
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
