import {
  Container, Box, makeStyles,
} from '@material-ui/core';
import React from 'react';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Typography from '#web-components/components/Typography';
import styles from './SidebarContent.styles';

export interface SidebarContentProps {
  logo: React.ReactNode;
  navLinks: React.ReactNode;
  menu: React.ReactNode;
  customClasses?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>;
  registryName?: string;
}

const useStyles = makeStyles(styles, { name: 'SidebarContent' });

export default function SidebarContent({
  logo, navLinks, menu, registryName = '', customClasses = {},
}: SidebarContentProps) {
  const classes = useStyles();
  return (
    <Container className={classes.root}>
      <Box className={classes.sidebarContent}>
        <Box className={customClasses?.logo || classes.logo}>
          {logo}
        </Box>
        {registryName && (
          <Box className={classes.registryName}><Typography variant="h6">{registryName}</Typography></Box>
        )}
        <Box className={classes.navLinks}>
          {navLinks}
        </Box>
        {menu}
      </Box>
    </Container>
  );
}
