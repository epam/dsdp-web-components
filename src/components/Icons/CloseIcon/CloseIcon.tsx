import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/close.svg?react';

import styles from './CloseIcon.styles';

const useStyles = makeStyles(styles, { name: 'CloseIcon' });

export default function CloseIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.closeIcon, className)}>
      <Icon />
    </span>
  );
}
