import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/dashboard.svg?react';

import styles from './DashboardIcon.styles';

type DashboardIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'DashboardIcon' });

export default function DashboardIcon({ className, title }: Readonly<DashboardIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
