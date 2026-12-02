import { makeStyles, Theme } from '@material-ui/core';

export const useStyles = makeStyles(({
  spacing, colors,
}: Theme) => ({
  footer: {
    marginTop: spacing(1),
    '& > * + *': {
      marginTop: spacing(1),
    },
  },
  hint: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing(1),
    color: colors.text.secondary,
    overflowWrap: 'anywhere',
  },
  hintIcon: {
    flexShrink: 0,
  },
  error: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing(1),
    color: colors.text.error,
    marginTop: spacing(2),
    overflowWrap: 'anywhere',
  },
  errorIcon: {
    flexShrink: 0,
    color: colors.text.error,
  },
}));
