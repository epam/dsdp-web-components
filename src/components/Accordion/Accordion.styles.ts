import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing }: Theme) => createStyles({
  label: {
    paddingLeft: spacing(2),
    paddingRight: spacing(2),
    paddingTop: spacing(1),
    paddingBottom: spacing(1),
    marginTop: spacing(6),
    marginLeft: `-${spacing(2)}px`,
    marginRight: `-${spacing(2)}px`,
    marginBottom: `-${spacing(1)}px`,
    display: 'flex',
    cursor: 'pointer',
  },
  fullWidth: {
    justifyContent: 'space-between',
  },
  icon: {
    transition: 'transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
    transform: 'rotate(0deg)',
    marginLeft: spacing(2),
  },
  iconActive: {
    transform: 'rotate(180deg)',
  },
  content: {
    paddingTop: spacing(3),
  },
});

export default styles;
