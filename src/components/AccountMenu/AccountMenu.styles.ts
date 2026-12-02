import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  menu: {
    paddingTop: spacing(3),
    position: 'relative',
    '&:before': {
      content: '""',
      position: 'absolute',
      top: 0,
      width: '100%',
      borderTop: `2px solid ${colors.layout.divider300}`,
    },
  },
  desktopNameWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing(2),
  },
  name: {
    position: 'relative',
    width: '100%',
    textTransform: 'inherit',
    padding: spacing(2),
    borderRadius: colors.navigation.accountMenu.corner,
  },
  mobileNameWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing(2),
  },
  mobileName: {
    marginLeft: spacing(2),
  },
  mb4: {
    marginBottom: spacing(4),
  },
  enabled: {
    color: colors.navigation.accountMenu.enabled.text,
    '& path': {
      stroke: colors.navigation.accountMenu.enabled.icon,
    },
    '&:hover': {
      background: colors.navigation.accountMenu.hovered.fill,
      color: colors.navigation.accountMenu.hovered.name,
      '&:before': {
        content: '""',
        position: 'absolute',
        left: 0,
        height: '100%',
        borderLeft: `2px solid ${colors.navigation.accountMenu.hovered.stroke}`,
      },
    },
    '&:focus': {
      background: colors.navigation.accountMenu.focused.fill,
      color: colors.navigation.accountMenu.focused.name,
      '&:before': {
        content: '""',
        position: 'absolute',
        left: 0,
        height: '100%',
        borderLeft: `2px solid ${colors.navigation.accountMenu.hovered.stroke}`,
      },
    },
  },
  selected: {
    background: colors.navigation.accountMenu.selected.fill,
    color: colors.navigation.accountMenu.selected.name,
    '& path': {
      fill: colors.navigation.accountMenu.selected.icon,
    },
    '&:before': {
      content: '""',
      position: 'absolute',
      left: 0,
      height: '100%',
      borderLeft: `2px solid ${colors.navigation.accountMenu.hovered.stroke}`,
    },
  },
  disabled: {
    cursor: 'default',
    pointerEvents: 'none',
    background: colors.navigation.accountMenu.disabled.fill,
    color: colors.navigation.accountMenu.disabled.name,
    '& path': {
      fill: colors.navigation.accountMenu.disabled.icon,
    },
  },
  menuItem: {
  },
  divider: {
    margin: spacing(2),
  },
  backToPortalIcon: {
    marginRight: spacing(1.5),
    verticalAlign: 'middle',
  },
  avatarImage: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    objectFit: 'cover' as const,
    display: 'block',
    flexShrink: 0,
  },
  backToPortalButton: {
    width: '100%',
    '& > button': {
      width: '100%',
      '& > span.MuiButton-label': {
        backgroundColor: colors.layout.backgroundSecondary,
      },
    },
  },
  logoutButton: {
    marginTop: spacing(4),
    width: '100%',
    '& > button': {
      width: '100%',
      '& > span.MuiButton-label': {
        backgroundColor: colors.layout.backgroundSecondary,
      },
    },
  },
});

export default styles;
