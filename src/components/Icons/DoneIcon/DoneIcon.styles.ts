import { Theme, createStyles } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  root: {
    '& svg': {
      fill: colors.additional.green500,
      verticalAlign: 'middle',
      lineHeight: 'inherit',
    },
  },
});

export default styles;
