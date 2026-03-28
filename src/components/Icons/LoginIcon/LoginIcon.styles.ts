import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  root: {
    '& svg': {
      fill: colors.icon.primary,
      verticalAlign: 'middle',
      lineHeight: 'inherit',
    },
  },
});

export default styles;
