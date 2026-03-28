import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/notification.svg?react';

import styles from './NotificationIcon.styles';

type NotificationIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'NotificationIcon' });

export default function NotificationIcon({ className, title }: Readonly<NotificationIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
