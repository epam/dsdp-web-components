import React from 'react';
import { Grid, makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Link from '#web-components/components/Link';
import Typography from '#web-components/components/Typography';
import styles from './LogoLink.styles';

const useStyles = makeStyles(styles, { name: 'EGovNavbar' });

export interface LogoLinkProps {
  appTitle: string;
  navLinkComponent: React.ElementType;
  homePath: string;
  logoIcon: React.ReactNode;
  direction?: 'right' | 'left';
  className?: string;
  logoClassName?: string;
}

const LogoLink: React.FC<LogoLinkProps> = (props) => {
  const {
    direction = 'left', appTitle, navLinkComponent, homePath, logoIcon, className, logoClassName,
  } = props;
  const classes = useStyles();

  return (
    <Link to={homePath} component={navLinkComponent} className={className}>
      <Grid
        container
        alignItems="center"
      >
        {
          direction === 'left' && <div className={clsx(classes.logo, logoClassName)}>{logoIcon}</div>
        }
        <Grid item className={classes.appTitle}>
          <Typography variant="accentSmallCompact">{appTitle}</Typography>
        </Grid>
        {
          direction === 'right' && <div className={clsx(classes.logo, logoClassName)}>{logoIcon}</div>
        }
      </Grid>
    </Link>
  );
};

export default LogoLink;
