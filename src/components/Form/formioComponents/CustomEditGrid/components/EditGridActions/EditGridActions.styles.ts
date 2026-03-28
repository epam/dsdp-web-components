import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, breakpoints }: Theme) => createStyles({
  root: {
    textAlign: 'right',
    marginRight: `-${spacing(2)}px`,

    '& button': {
      margin: 0,
    },
  },
  actionsContainer: {
    maxHeight: spacing(40),
    overflowY: 'auto',

    [breakpoints.down('tabletL')]: {
      maxHeight: '100%',
    },
  },
  menuItem: {
    whiteSpace: 'normal',
  },
  menuItemDelete: {
    color: colors.pageElements.dropdownMenuOption.enabledError.name,
    '&:hover': {
      color: colors.pageElements.dropdownMenuOption.hoveredError.name,
      backgroundColor: colors.pageElements.dropdownMenuOption.hoveredError.background,
    },
  },
  menuList: {
    minWidth: spacing(25),
    maxWidth: spacing(60),
    wordBreak: 'break-word',
    [breakpoints.down('tabletL')]: {
      maxWidth: '100%',
    },
  },
  line: {
    margin: spacing(2),
    marginBottom: spacing(3),
    height: 2,
    backgroundColor: colors.layout.divider300,
    border: 'none',
    [breakpoints.down('tabletL')]: {
      marginTop: spacing(2) - 1,
      marginBottom: spacing(2) - 1,
    },
  },
  divider: {
    display: 'none',
    [breakpoints.down('tabletL')]: {
      display: 'block',
    },
  },
});

export default styles;
