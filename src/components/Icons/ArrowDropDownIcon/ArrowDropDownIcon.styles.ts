import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  icon: {
    display: 'flex',
    alignItems: 'center',
    '& path': {
      fill: colors.icon.primary,
    },
  },
});

export default styles;
