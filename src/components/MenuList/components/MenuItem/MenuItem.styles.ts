import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors, breakpoints }: Theme) => createStyles({
  enabled: {
    width: '100%',
    display: 'inline-flex',
    whiteSpace: 'nowrap',
    padding: spacing(2),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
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
    position: 'relative',
    width: '100%',
    paddingRight: spacing(5),
  },
  icon: {
    position: 'absolute',
    top: spacing(2),
    right: spacing(2),
  },
});

export default styles;
