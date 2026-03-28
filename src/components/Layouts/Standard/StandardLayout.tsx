import React, { useMemo } from 'react';
import {
  Box, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Container from '#web-components/components/Container';
import Typography from '#web-components/components/Typography';
import Grid from '#web-components/components/Grid';
import type { TypographyProps } from '#web-components/components/Typography';
import TopBar from '#web-components/components/Layouts/components/TopBar';
import type { TopBarClassKey } from '#web-components/components/Layouts/components/TopBar/TopBar.styles';
import InlineButton from '#web-components/components/InlineButton';
import { ArrowLeftIcon } from '#web-components/components/Icons';

import MobileTopBar from '#web-components/components/Layouts/components/MobileTopBar';
import SidebarContent from '#web-components/components/Layouts/components/SidebarContent/SidebarContent';
import type {
  SidebarContentClassKey,
} from '#web-components/components/Layouts/components/SidebarContent/SidebarContent.styles';
import IconButton from '#web-components/components/IconButton';
import styles, { StandardLayoutClassKey } from './StandardLayout.styles';

export interface StandardLayoutProps {
  title: string;
  titleVariant?: string;
  sidebar: {
    logo: React.ReactNode;
    navLinks?: React.ReactNode;
    menu?: React.ReactNode;
  };
  topbar?: React.ReactNode;
  backLink?: {
    title: string,
    path: string,
    RouterNavLink: React.ElementType,
  };
  sideBarContentCustomClasses?: Partial<ClassNameMap<SidebarContentClassKey>>;
  topBarCustomClasses?: Partial<ClassNameMap<TopBarClassKey>>;
  children: React.ReactNode;
  description?: string;
  registryName?: string;
  registryFullName?: string;
  loader?: React.ReactNode;
  footer?: React.ReactNode;
  showNavigation: boolean;
  className?: string;
  customClasses?: Partial<ClassNameMap<StandardLayoutClassKey>>;
}

const useStyles = makeStyles(styles, { name: 'StandardLayout' });

export default function StandardLayout(props: StandardLayoutProps) {
  const {
    title,
    titleVariant = 'h1',
    sidebar,
    sideBarContentCustomClasses = {},
    topBarCustomClasses = {},
    topbar = null,
    children,
    registryName = '',
    registryFullName = '',
    description = '',
    backLink = undefined,
    loader = null,
    footer = null,
    showNavigation,
    className = '',
    customClasses = {},
  } = props;
  const higherThanTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.up('desktopS'));
  const isLessThanTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.down('tabletL'));
  const isTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.only('tabletL'));

  const containerSpacing = useMemo(() => {
    if (isTabletL) {
      return 4;
    }
    if (higherThanTabletL) {
      return 6;
    }
    return 3;
  }, [higherThanTabletL, isTabletL]);

  const classes = useStyles({ classes: customClasses });

  return (
    <Container spacing={0} classes={{ root: className }}>
      <Box className={classes.main}>
        {loader}
        <Grid wrap="nowrap" container>
          {higherThanTabletL && (
            <Grid item className={classes.sidebar}>
              <SidebarContent
                customClasses={sideBarContentCustomClasses}
                logo={sidebar.logo}
                navLinks={sidebar.navLinks}
                menu={sidebar.menu}
              />
            </Grid>
          )}
          <Grid xs={12} item className={classes.content}>
            <Box className={classes.topBarWrapper}>
              {higherThanTabletL
                ? (
                  <TopBar name={registryName} fullName={registryFullName} customClasses={topBarCustomClasses}>
                    {topbar}
                  </TopBar>
                )
                : (
                  <MobileTopBar
                    showNavigation={showNavigation}
                    registryName={registryName}
                    logo={backLink ? (
                      <Box
                        display="flex"
                        justifyContent="flex-start"
                        alignItems="center"
                        flexWrap="nowrap"
                        marginLeft={1}
                      >
                        <IconButton
                          size="medium"
                          component={backLink.RouterNavLink}
                          to={backLink.path}
                          className={classes.backIcon}
                        >
                          <ArrowLeftIcon />
                        </IconButton>
                        <Typography
                          className={classes.linkTitle}
                          variant="accentSmallCompact"
                        >
                          {backLink.title}
                        </Typography>
                      </Box>
                    ) : sidebar.logo}
                    navLinks={sidebar.navLinks}
                    menu={sidebar.menu}
                  >
                    {topbar}
                  </MobileTopBar>
                )}
            </Box>
            <Box className={classes.body}>
              <Container spacing={containerSpacing}>
                {
                  backLink && higherThanTabletL && (
                    <InlineButton
                      size="small"
                      leftIcon={<ArrowLeftIcon />}
                      component={backLink.RouterNavLink}
                      to={backLink.path}
                      classes={{ link: classes.link }}
                    >
                      {backLink.title}
                    </InlineButton>
                  )
                }
                <Box className={classes.title}>
                  <Typography
                    variant={titleVariant as TypographyProps['variant']}
                    component="h1"
                    className={classes.h1}
                  >
                    {title}
                  </Typography>
                  {description
                    && (
                    <Typography
                      variant={isLessThanTabletL ? 'textSmallCompact' : 'textRegular'}
                      className={classes.description}
                    >
                      {description}
                    </Typography>
                    )}
                </Box>
                {children}
              </Container>
            </Box>
            {footer}
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
