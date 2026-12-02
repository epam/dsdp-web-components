import { createStyles, Theme } from '@material-ui/core';

const styles = ({
  spacing, colors, transitions,
}: Theme) => createStyles({
  root: {
    width: spacing(7),
    height: spacing(4),
    padding: 0,
  },
  switchBase: {
    padding: 1,
    transform: 'translateY(2px)',
    '&$checked': {
      transform: 'translate(20px,2px)',
      color: colors.base.white,
      '& + $track': {
        backgroundColor: colors.additional.blue500,
        opacity: 1,
        border: 'none',
      },
    },
    '&$focusVisible $thumb': {
      color: colors.additional.blue500,
      border: `${spacing(1)} solid #fff`,
    },
  },
  thumb: {
    width: spacing(3),
    height: spacing(3),
  },
  track: {
    borderRadius: spacing(2),
    border: `1px solid ${colors.base.grey500}`,
    backgroundColor: colors.base.grey50,
    opacity: 1,
    transition: transitions.create(['background-color', 'border']),
  },
  checked: {},
  focusVisible: {},
});
export default styles;
