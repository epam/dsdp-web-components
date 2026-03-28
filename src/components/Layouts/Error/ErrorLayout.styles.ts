import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, breakpoints }: Theme) => createStyles({
  root: {
    paddingTop: spacing(2),
    [breakpoints.down('tabletL')]: {
      paddingTop: 0,
    },
  },
  description: {
    marginTop: spacing(3),
    [breakpoints.down('tabletL')]: {
      marginTop: spacing(2),
    },
    color: colors.text.secondary,
  },
  button: {
    marginTop: spacing(6),
    marginBottom: spacing(3),
  },
  link: {
    '& svg': {
      transform: 'rotate(180deg)',
    },
  },
  systemError: {
    marginTop: spacing(4),
  },
  supportEmail: {
    marginTop: spacing(4),
  },
});

export default styles;
