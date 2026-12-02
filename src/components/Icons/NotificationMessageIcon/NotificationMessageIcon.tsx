import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';

import Icon from '#web-components/assets/icons/NotificationMessage.svg?react';
import styles from './NotificationMessageIcon.styles';

type NotificationMessageIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'NotificationMessageIcon' });

export default function NotificationMessageIcon({ className }: Readonly<NotificationMessageIconProps>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
