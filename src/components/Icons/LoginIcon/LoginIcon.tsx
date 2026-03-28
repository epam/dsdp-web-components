import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/login.svg?react';

import styles from './LoginIcon.styles';

const useStyles = makeStyles(styles, { name: 'LoginIcon' });

export default function LoginIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)}>
      <Icon />
    </span>
  );
}
