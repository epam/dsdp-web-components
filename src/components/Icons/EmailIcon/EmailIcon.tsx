import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/mail.svg?react';
import styles from './EmailIcon.styles';

const useStyles = makeStyles(styles, { name: 'EmailIcon' });

export default function EmailIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
