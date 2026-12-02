import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: spacing(5),
    height: spacing(5),
    borderRadius: '50%',
    backgroundColor: colors.additional.purplyBlue500,
    flexShrink: 0,
    '& svg': {
      color: colors.icon.reversedPrimary,
    },
  },
});

export default styles;
