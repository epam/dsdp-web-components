import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing }: Theme) => createStyles({
  root: {
    width: ({ size }: { size: number }) => spacing(size),
    height: ({ size }: { size: number }) => spacing(size),
  },
});

export default styles;
