import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  root: {
    overflow: 'hidden',
    paddingTop: spacing(3),
    paddingBottom: spacing(3),
    paddingLeft: spacing(6),
    display: 'grid',
    gridTemplateColumns: '1fr 90px',
    gridColumnGap: spacing(4),
    alignItems: 'center',
  },
  name: {
    display: 'inline',
    cursor: 'pointer',
    color: colors.navigation.topBar.title,
  },
  alignRight: {
    gridTemplateColumns: 'none',
    justifyContent: 'flex-end',
  },
  children: {
    paddingTop: spacing(2),
    paddingBottom: spacing(2),
  },
});

export default styles;
