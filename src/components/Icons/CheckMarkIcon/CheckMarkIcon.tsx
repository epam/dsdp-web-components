import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/checkMark.svg?react';
import styles from './CheckMarkIcon.styles';

const useStyles = makeStyles(styles, { name: 'CheckMarkIcon' });

export default function CheckMarkIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
