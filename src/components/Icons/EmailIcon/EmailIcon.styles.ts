import { Theme, createStyles } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  root: {
    display: 'inline-flex',
    '& path': {
      fill: colors.icon.primary,
    },
  },
});

export default styles;
