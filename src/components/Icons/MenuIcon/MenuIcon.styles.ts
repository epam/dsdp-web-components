import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  root: {
    display: 'inline-flex',
    '& path': {
      fill: colors.text.primary,
    },
  },
});

export default styles;
