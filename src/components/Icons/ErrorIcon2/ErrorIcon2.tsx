import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Error2.svg?react';

import styles from './ErrorIcon2.styles';

type ErrorIcon2Props = {
  className?: string;
  size?: number | string;
};

const useStyles = makeStyles(styles, { name: 'ErrorIcon2' });

export default function ErrorIcon2({ className, size = 19.5 }: Readonly<ErrorIcon2Props>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon width={size} height={size} />
    </span>
  );
}
