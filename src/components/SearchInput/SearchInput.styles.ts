import { createStyles, Theme } from '@material-ui/core';

const styles = (theme: Theme) => createStyles({
  search: {
    width: theme.spacing(60),

    '& .MuiInput-root.MuiInput-formControl': {
      padding: `${theme.spacing(1)}px ${theme.spacing(2)}px`,
    },
  },
  group: {
    color: theme.colors.text.secondary,
    paddingLeft: theme.spacing(2),
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    display: 'block',
  },
  searchItem: {
    cursor: 'pointer',
  },
  menuList: {
    paddingTop: theme.spacing(2),
  },
  groupDivider: {
    margin: `${theme.spacing(2)}px ${theme.spacing(2)}px`,
  },
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: theme.spacing(4),
    gap: theme.spacing(4),
  },
  errorTitle: {
    color: theme.colors.text.primary,
  },
  errorDescription: {
    color: theme.colors.text.secondary,
  },
  '@keyframes spin': {
    from: { transform: 'rotate(0deg)' },
    to: { transform: 'rotate(360deg)' },
  },
  loadingIndicator: {
    marginRight: theme.spacing(3),
    color: theme.colors.icon.secondary,
    animation: '$spin 0.8s linear infinite',
    flexShrink: 0,
  },
});

export default styles;
