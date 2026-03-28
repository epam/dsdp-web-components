import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, breakpoints }: Theme) => createStyles({
  root: {
    width: spacing(47) + 2,
    display: 'inline-flex',
    alignItems: 'center',
    outline: '2px solid',
    padding: spacing(3),
    boxSizing: 'border-box',
    borderRadius: colors.pageElements.accountType.corner,
    outlineColor: colors.pageElements.accountType.enabled.stroke,
    backgroundColor: colors.pageElements.accountType.enabled.fill,
    color: colors.pageElements.accountType.enabled.name,

    '&:hover': {
      outlineColor: colors.pageElements.accountType.hovered.stroke,
      backgroundColor: colors.pageElements.accountType.hovered.fill,
      color: colors.pageElements.accountType.hovered.name,
      cursor: 'pointer',
    },

    [breakpoints.down('tabletL')]: {
      width: '100%',
      flexDirection: 'column',
      justifyContent: 'space-around',
      textAlign: 'center',
    },
  },
  selected: {
    borderColor: colors.pageElements.accountType.selected.stroke,
    backgroundColor: colors.pageElements.accountType.selected.fill,
    color: colors.pageElements.accountType.selected.name,
    pointerEvents: 'none',
  },
  disabled: {
    borderColor: colors.pageElements.accountType.disabled.stroke,
    backgroundColor: colors.pageElements.accountType.disabled.fill,
    color: colors.pageElements.accountType.disabled.name,
    pointerEvents: 'none',
  },
  title: {
    marginLeft: spacing(2),

    [breakpoints.down('tabletL')]: {
      marginTop: spacing(1),
      marginLeft: 0,
    },
  },
});

export default styles;
