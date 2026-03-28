import React from 'react';
import { Box, makeStyles } from '@material-ui/core';
import Navbar from '#web-components/components/Navbar';
import Container from '#web-components/components/Container';
import LinkBack from '#web-components/components/LinkBack';
import LogoLink from '#web-components/components/Navbar/components/LogoLink';
import styles from './ErrorLayoutHeader.styles';

export interface ErrorLayoutHeaderProps {
  link: string;
  title?: string;
  navLinkComponent: React.ElementType;
  appTitle: string;
  homePath: string;
  logoIcon: React.ReactNode;
  hideNavigation?: boolean;
}

const useStyles = makeStyles(styles, { name: 'ErrorLayoutHeader' });

export default function ErrorLayoutHeader({
  link, title = '', navLinkComponent, appTitle, homePath, hideNavigation, logoIcon,
}:ErrorLayoutHeaderProps) {
  const classes = useStyles();
  return (
    <Container classes={{ root: classes.container }}>
      <Navbar disableBackground>
        <Box className={classes.box}>
          <Box>
            {!hideNavigation && <LinkBack to={link} title={title} component={navLinkComponent} />}
          </Box>
          <LogoLink
            direction="right"
            logoIcon={logoIcon}
            navLinkComponent={navLinkComponent}
            appTitle={appTitle}
            homePath={homePath}
          />
        </Box>
      </Navbar>
    </Container>

  );
}
