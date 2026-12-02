import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors, breakpoints }: Theme) => createStyles({
  root: {
    position: 'relative',
    [breakpoints.down('desktopS')]: {
      width: spacing(6),
    },
    [breakpoints.down('tabletS')]: {
      width: '100%',
      marginRight: spacing(2),
    },
  },
  name: {
    position: 'relative',
    textTransform: 'inherit',
    padding: spacing(1),
    [breakpoints.up('desktopS')]: {
      width: '100%',
      borderRadius: colors.navigation.accountMenu.corner,
    },
  },
  enabled: {
    [breakpoints.up('desktopS')]: {
      color: colors.navigation.accountMenu.enabled.text,
      '& path': {
        fill: colors.navigation.accountMenu.enabled.icon,
      },
      '&:hover': {
        background: colors.navigation.accountMenu.hovered.fill,
        color: colors.navigation.accountMenu.hovered.name,
        '& path': {
          fill: colors.navigation.accountMenu.hovered.icon,
        },

        '&:after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          width: '100%',
          borderBottom: `2px solid ${colors.navigation.accountMenu.hovered.stroke}`,
        },
      },
      '&:focus': {
        background: colors.navigation.accountMenu.focused.fill,
        color: colors.navigation.accountMenu.focused.name,
        '&:after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          width: '100%',
          borderBottom: `2px solid ${colors.navigation.accountMenu.hovered.stroke}`,
        },
      },
    },
  },
  lang: {
    [breakpoints.up('desktopS')]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gridColumnGap: spacing(1),
      alignItems: 'center',
    },
  },
  menuItem: {
    display: 'grid',
    gridTemplateColumns: '1fr 24px',
    gridColumnGap: spacing(5),
    alignItems: 'center',
    '& > svg': {
      justifySelf: 'end',
    },
  },
  menuItemValue: {
    paddingRight: 0,
  },
});
export default styles;
