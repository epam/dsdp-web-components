import React from 'react';
import { Button as MaterialButton, ButtonProps as MaterialButtonProps, makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import styles from './Button.styles';

export enum ButtonVariants {
  primary = 'primary',
  secondary = 'secondary',
  tertiary = 'tertiary',
  text = 'text',
  link = 'link',
}

export type ButtonProps = Pick<MaterialButtonProps,
'type' |
'onClick' |
'disabled' |
'children' |
'className' |
'size' |
'startIcon' |
'endIcon' |
'disableRipple' |
'fullWidth' |
'buttonRef'> & {
  variant?: ButtonVariants;
  'data-xpath'?: string;
  'data-disable-in-preview'?: boolean;
};

const useStyles = makeStyles(styles, { name: 'Button' });

const buttonPropsMap: Record<ButtonVariants, Partial<MaterialButtonProps>> = {
  primary: {
    variant: 'contained',
    color: 'primary',
  },
  secondary: {
    variant: 'outlined',
    color: 'secondary',
  },
  tertiary: {
    variant: 'contained',
    color: 'default',
  },
  text: {
    variant: 'text',
    color: 'default',
  },
  link: {
    variant: 'text',
    color: 'default',
  },
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((
  {
    onClick, disabled, children, variant = ButtonVariants.primary,
    className,
    size,
    startIcon,
    disableRipple,
    fullWidth,
    'data-xpath': dataXPath,
    'data-disable-in-preview': dataDisableInPreview,
    type,
    endIcon,
    ...rest
  },
  buttonRef,
) => {
  const {
    tertiary, link, fullWidth: fullWidthClass, ...muiClasses
  } = useStyles();
  return (
    <div className={clsx(className, fullWidth && fullWidthClass)}>
      <MaterialButton
        {...rest}
        type={type}
        fullWidth={fullWidth}
        classes={muiClasses}
        className={clsx(
          !!startIcon && muiClasses.iconSizeSmall,
          variant === 'link' && link,
          variant === ButtonVariants.tertiary && tertiary,
        )}
        onClick={onClick}
        disabled={disabled}
        variant={buttonPropsMap[variant].variant}
        color={buttonPropsMap[variant].color}
        size={size}
        ref={buttonRef}
        startIcon={startIcon}
        endIcon={endIcon}
        disableRipple={disableRipple !== false}
        data-xpath={dataXPath}
        data-disable-in-preview={dataDisableInPreview}
      >
        {children}
      </MaterialButton>
    </div>
  );
});

Button.displayName = 'Button';

export default Button;
