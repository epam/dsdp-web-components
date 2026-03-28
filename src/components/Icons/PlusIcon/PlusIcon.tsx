import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/plus.svg?react';
import styles from './PlusIcon.styles';

const useStyles = makeStyles(styles, { name: 'PlusIcon' });

export default function PlusIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
