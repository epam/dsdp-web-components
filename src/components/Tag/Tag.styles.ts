import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    minWidth: spacing(8),
    maxWidth: '100%',
    padding: spacing(1, 2),
    borderRadius: colors.pageElements.tag.enabled.corner,
    boxSizing: 'border-box',
    cursor: 'default',
    userSelect: 'none',
    border: '1px solid transparent',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    '& p': {
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
  },
  filled: {
    backgroundColor: colors.pageElements.tag.enabled.fill,
    color: colors.pageElements.tag.enabled.text,
    '&:hover, &$hovered': {
      backgroundColor: colors.pageElements.tag.hovered.fill,
      color: colors.pageElements.tag.hovered.text,
    },
    '&:active, &$pressed': {
      backgroundColor: colors.pageElements.tag.pressed.fill,
      color: colors.pageElements.tag.pressed.text,
    },
    '&$disabled': {
      backgroundColor: colors.pageElements.tag.disabled.fill,
      color: colors.pageElements.tag.disabled.text,
    },
  },
  outlined: {
    backgroundColor: 'transparent',
    borderColor: colors.pageElements.tag.enabled.stroke,
    color: colors.pageElements.tag.enabled.text,
    '&:hover, &$hovered': {
      borderColor: colors.pageElements.tag.hovered.stroke,
      color: colors.pageElements.tag.hovered.text,
    },
    '&:active, &$pressed': {
      borderColor: colors.pageElements.tag.pressed.stroke,
      color: colors.pageElements.tag.pressed.text,
    },
    '&$disabled': {
      borderColor: colors.pageElements.tag.disabled.stroke,
      color: colors.pageElements.tag.disabled.text,
    },
  },
  hovered: {},
  pressed: {},
  disabled: {
    pointerEvents: 'none',
  },
});

export default styles;
