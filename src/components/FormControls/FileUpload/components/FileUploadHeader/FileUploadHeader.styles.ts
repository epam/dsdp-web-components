import { makeStyles, Theme } from '@material-ui/core';

export const useStyles = makeStyles(({
  spacing, colors,
}: Theme) => ({
  header: {
    marginBottom: spacing(1),
    display: 'flex',
    alignItems: 'center',
    gap: spacing(1),
  },
  title: {
    margin: 0,
  },
  helpIconWrapper: {
    lineHeight: 0,
  },
  helpIcon: {
    color: colors.text.secondary,
  },
}));
