import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import React from 'react';
import type { TypographyProps } from '#web-components/components/Typography';
import styles from './EmojiIcon.styles';

export interface EmojiIconProps {
  children: string;
  size?: number | string;
  className?: string;
  variant?: TypographyProps['variant']
}

const useStyles = makeStyles(styles, { name: 'EmojiIcon' });

export default function EmojiIcon({
  children, size = 24, className, variant,
}: Readonly<EmojiIconProps>) {
  const classes = useStyles({ size });
  return (
    <span role="img" aria-label="" className={clsx(classes.root, variant && classes[variant], className)}>
      {children}
    </span>
  );
}
