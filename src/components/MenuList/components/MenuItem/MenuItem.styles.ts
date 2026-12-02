import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors, breakpoints }: Theme) => createStyles({
  enabled: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
    padding: spacing(2),
    overflow: 'hidden',
    color: colors.pageElements.dropdownMenuOption.enabled.name,
    '&:hover': {
      color: colors.pageElements.dropdownMenuOption.hovered.name,
      backgroundColor: colors.pageElements.dropdownMenuOption.hovered.background,
    },

    [breakpoints.down('tabletL')]: {
      whiteSpace: 'normal',
    },
  },
  small: {
    padding: `${spacing(1) + 3}px ${spacing(2)}px ${spacing(1) + 3}px ${spacing(2)}px`,
    '& svg': {
      fontSize: spacing(3),
    },
  },
  plain: {
    pointerEvents: 'none',
    cursor: 'default',
  },
  value: {
    flex: 1,
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  icon: {
    flexShrink: 0,
    marginLeft: 'auto',
  },
});

export default styles;
