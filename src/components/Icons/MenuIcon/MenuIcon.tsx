import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/menu.svg?react';
import styles from './MenuIcon.styles';

const useStyles = makeStyles(styles, { name: 'MenuIcon' });

export default function MenuIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
