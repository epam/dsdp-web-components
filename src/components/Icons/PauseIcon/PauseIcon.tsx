import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/pause.svg?react';
import styles from './PauseIcon.styles';

const useStyles = makeStyles(styles, { name: 'PauseIcon' });

export default function PauseIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
