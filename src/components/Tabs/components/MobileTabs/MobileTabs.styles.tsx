import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  root: {
    width: '100%',
    padding: spacing(2),
    borderBottom: `2px solid ${colors.layout.divider300}`,
    marginBottom: spacing(4),
    cursor: 'pointer',
    borderStartEndRadius: colors.navigation.tab.corner,
    borderStartStartRadius: colors.navigation.tab.corner,

    '&:hover': {
      color: colors.navigation.tab.hovered.name,
      background: colors.navigation.tab.hovered.fill,
      borderBottom: `2px solid ${colors.text.primary}`,
    },
  },
  arrowUp: {
    transform: 'rotate(180deg)',
  },
  active: {
    color: colors.navigation.tab.selected.name,
    background: colors.navigation.tab.selected.fill,
    borderBottom: `2px solid ${colors.text.primary}`,
  },
});

export default styles;
