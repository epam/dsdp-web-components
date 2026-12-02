import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: spacing(4),
    height: spacing(4),
    borderRadius: '50%',
    border: `1px solid ${colors.additional.royalBlue700}`,
    backgroundColor: colors.base.white,
    color: colors.additional.royalBlue700,
    flexShrink: 0,
  },
  fullSize: {
    width: spacing(6),
    height: spacing(6),
  },
});

export default styles;
