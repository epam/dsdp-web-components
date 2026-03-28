import { createStyles, Theme } from '@material-ui/core';
import type { NavbarProps } from './Navbar';

const styles = ({ colors, spacing }: Theme) => createStyles({
  root: {
    height: spacing(10),
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  appBar: {
    height: '100%',
    zIndex: 0,
    boxShadow: 'none',
  },
  appBarColorPrimary: ({ disableBackground: isBackgroundPrimary = false }: NavbarProps) => ({
    backgroundColor: colors.layout[isBackgroundPrimary ? 'backgroundPrimary' : 'backgroundSecondary'],
    color: colors.text.primary,
  }),
});

export default styles;
