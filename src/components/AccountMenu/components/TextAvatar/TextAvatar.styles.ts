import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing }: Theme) => createStyles({
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: spacing(4),
    height: spacing(4),
    borderRadius: '50%',
    border: '1px solid',
    borderColor: 'inherit',
    color: 'inherit',
    flexShrink: 0,
  },
});

export default styles;
