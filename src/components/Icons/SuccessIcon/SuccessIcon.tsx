import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Success.svg?react';

import styles from './SuccessIcon.styles';

type SuccessIconProps = {
  className?: string;
  size?: number | string;
};

const useStyles = makeStyles(styles, { name: 'SuccessIcon' });

export default function SuccessIcon({ className, size = 19.5 }: Readonly<SuccessIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon width={size} height={size} />
    </span>
  );
}
