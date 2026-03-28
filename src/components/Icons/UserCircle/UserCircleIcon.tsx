import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/userCircle.svg?react';

import styles from './UserCircleIcon.styles';

type UserCircleIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'UserCircleIcon' });

export default function UserCircleIcon({ className, title }: Readonly<UserCircleIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
