import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  closeIcon: {
    display: 'flex',
    '& svg': {
      fill: colors.icon.primary,
      verticalAlign: 'middle',
      lineHeight: 'inherit',
    },
  },
});

export default styles;
