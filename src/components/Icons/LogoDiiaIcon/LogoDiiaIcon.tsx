import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/logoDiia.svg?react';
import styles from './LogoDiiaIcon.styles';

const useStyles = makeStyles(styles, { name: 'LogoDiiaIcon' });

export default function LogoDiiaIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
