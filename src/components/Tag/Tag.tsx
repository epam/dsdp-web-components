import { makeStyles } from '@material-ui/core';
import React from 'react';
import clsx from 'clsx';
import Typography from '#web-components/components/Typography';
import styles from './Tag.styles';

export type TagVariant = 'filled' | 'outlined';

export interface TagProps {
  className?: string;
  children?: React.ReactNode;
  /** Controls visual style of the tag. Defaults to 'filled'. */
  variant?: TagVariant;
  /** When true the tag is non-interactive and shown in disabled state. */
  disabled?: boolean;
  /** For visual testing only: forces the hover appearance. */
  forceHover?: boolean;
  /** For visual testing only: forces the pressed/active appearance. */
  forcePressed?: boolean;
  classes?: ReturnType<typeof useStyles>;
}

const useStyles = makeStyles(styles, { name: 'Tag' });

export default function Tag({
  className,
  children,
  variant = 'filled',
  disabled = false,
  forceHover = false,
  forcePressed = false,
}: Readonly<TagProps>) {
  const classes = useStyles();
  return (
    <span
      className={clsx(
        classes.root,
        variant === 'filled' ? classes.filled : classes.outlined,
        disabled && classes.disabled,
        forceHover && classes.hovered,
        forcePressed && classes.pressed,
        className,
      )}
    >
      <Typography variant="textSmall">{children}</Typography>
    </span>
  );
}
