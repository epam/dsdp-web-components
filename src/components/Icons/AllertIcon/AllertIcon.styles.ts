import { Theme, createStyles } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  root: {
    display: 'inline-flex',
    '& svg': {
      fill: colors.icon.primary,
      verticalAlign: 'middle',
      lineHeight: 'inherit',
    },
  },
});

export default styles;
