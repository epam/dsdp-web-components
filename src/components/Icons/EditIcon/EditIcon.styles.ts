import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors }: Theme) => createStyles({
  editIcon: {
    '& svg': {
      fill: colors.icon.primary,
    },
  },
});

export default styles;
