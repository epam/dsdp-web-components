import { createStyles, Theme } from '@material-ui/core';

const styles = ({ typography }: Theme) => createStyles({
  button: {
    ...typography.textSmall,
  },
});

export default styles;
