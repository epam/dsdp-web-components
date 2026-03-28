import React from 'react';
import {
  Box, Link, makeStyles,
} from '@material-ui/core';
import clsx from 'clsx';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Typography from '#web-components/components/Typography';
import styles from './NavLink.styles';

export type NavLinkProps = {
  name: string,
  component: React.ElementType,
  to: string,
  selected?: boolean,
  icon?: React.ReactElement,
  disabled?: boolean,
  className?: string,
  customClasses?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
};

const useStyles = makeStyles(styles, { name: 'NavLink' });

export default function NavLink({
  name,
  component,
  to,
  selected,
  icon,
  disabled,
  className,
  customClasses,
}: NavLinkProps) {
  const classes = useStyles();
  return (
    <Link
      to={to}
      className={clsx(classes.root, {
        [customClasses?.enabled || classes.enabled]: !disabled && !selected,
        [customClasses?.selected || classes.selected]: selected,
        [classes.disabled]: disabled,
      }, className)}
      component={component}
      disabled={disabled}
    >
      {icon && (
        <Box className={classes.icon}>
          {icon}
        </Box>
      )}
      <Typography variant="accentTiny" className={classes.name}>
        {name}
      </Typography>
    </Link>
  );
}
