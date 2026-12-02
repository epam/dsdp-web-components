import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Warning.svg?react';

import styles from './WarningIcon.styles';

type WarningIconProps = {
  className?: string;
  size?: number | string;
};

const useStyles = makeStyles(styles, { name: 'WarningIcon' });

export default function WarningIcon({ className, size = 19.5 }: Readonly<WarningIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon width={size} height={size} />
    </span>
  );
}
