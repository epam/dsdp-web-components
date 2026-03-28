import React from 'react';
import { IconButton as MuiIconButton, IconButtonProps as MuiIconButtonProps, makeStyles } from '@material-ui/core';
import clsx from 'clsx';

import styles from './IconButton.styles';

export type IconButtonProps =
  Pick<MuiIconButtonProps, 'children' | 'className' | 'aria-label' | 'onClick' | 'buttonRef' | 'disabled' | 'title'>
  & {
    'data-xpath'?: string,
    size?: 'large' | 'medium' | 'small',
    isActive?: boolean,
    component?: React.ElementType,
    to?: string,
  };

const useStyles = makeStyles(styles, { name: 'IconButton' });

// Change IconButton to use forwardRef
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(({
  className, children, 'aria-label': ariaLabel, onClick, disabled, 'data-xpath': dataXpath, title,
  size = 'medium', isActive,
  component: Component,
  to,
}, buttonRef) => {
  const classes = useStyles();

  return (
    <MuiIconButton
      className={clsx(className, classes.root, {
        [classes.disabled]: disabled,
        [classes.large]: size === 'large',
        [classes.medium]: size === 'medium',
        [classes.small]: size === 'small',
        [classes.active]: isActive,
      })}
      aria-label={ariaLabel}
      edge="start"
      disableRipple
      color="inherit"
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      data-xpath={dataXpath}
      title={title}
    >
      {Component ? <Component to={to}>{children}</Component> : children}
    </MuiIconButton>
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;
