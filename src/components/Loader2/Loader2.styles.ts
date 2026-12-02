import { createStyles, Theme } from '@material-ui/core';

const styles = (theme: Theme) => createStyles({
  root: {},
  description: {
    background: 'transparent',
  },
  loaderIconWrapper: {
    position: 'relative',
    display: 'inline-flex',
  },
  track: {
    color: theme.colors.base.jetGrey200,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  progress: {
    color: theme.colors.additional.royalBlue500,
  },
});

export default styles;
