import React, { useCallback, useMemo, useState } from 'react';
import {
  Box, Drawer, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import Grid from '#web-components/components/Grid';
import IconButton from '#web-components/components/IconButton';
import { CloseIcon, KebabMenuIcon } from '#web-components/components/Icons';
import styles from './MobileTopBar.styles';
import SidebarContent from '../SidebarContent';

interface MobileTopBarProps {
  children?: React.ReactNode;
  logo: React.ReactNode;
  navLinks: React.ReactNode;
  menu: React.ReactNode;
  showNavigation: boolean;
  registryName?: string;
}

const useStyles = makeStyles(styles, { name: 'MobileTopBar' });

export default function MobileTopBar({
  children, logo, navLinks, showNavigation, menu, registryName,
}: MobileTopBarProps) {
  const classes = useStyles();
  const [state, setState] = useState(false);
  const isTabletLView = useMediaQuery((theme: Theme) => theme.breakpoints.up('tabletL'));

  const toggleDrawer = useCallback((open: boolean) => (
    event: React.KeyboardEvent | React.MouseEvent,
  ) => {
    if (
      event.type === 'keydown'
      && ((event as React.KeyboardEvent).key === 'Tab'
        || (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }

    setState(open);
  }, []);

  const MobileLogo = useMemo(() => {
    return (
      <Box display="flex" flexWrap="nowrap" justifyContent="space-between" alignItems="center">
        {logo}
        <IconButton onClick={toggleDrawer(false)}>
          <CloseIcon />
        </IconButton>
      </Box>
    );
  }, [logo, toggleDrawer]);

  return (
    <Grid className={classes.root} container wrap="nowrap" alignItems="center" justifyContent="space-between">
      <Grid item className={classes.logo}>{logo}</Grid>
      <Grid item className={classes.actions}>
        {children}
        { showNavigation && (
        <IconButton className={classes.menuButton} onClick={toggleDrawer(true)} data-xpath="menu-button">
          <KebabMenuIcon />
        </IconButton>
        ) }
        <Drawer
          anchor={isTabletLView ? 'right' : 'top'}
          open={state}
          onClose={toggleDrawer(false)}
          classes={{ paper: classes.drawerPaper }}
        >
          <SidebarContent
            logo={MobileLogo}
            navLinks={navLinks}
            menu={menu}
            registryName={registryName}
          />
        </Drawer>
      </Grid>
    </Grid>

  );
}
