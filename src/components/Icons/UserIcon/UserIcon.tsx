import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import { UserIcon as Icon } from '@phosphor-icons/react';

import IconContainer, { type IconContainerProps } from '#web-components/components/IconContainer';
import styles from './UserIcon.styles';

type UserIconProps = {
  className?: string;
  size?: number;
  variant?: IconContainerProps['variant'];
};

const useStyles = makeStyles(styles, { name: 'UserIcon' });

export default function UserIcon({ className, size = 18, variant }: Readonly<UserIconProps>) {
  const classes = useStyles();
  return (
    <IconContainer variant={variant}>
      <Icon className={clsx(classes.icon, className)} size={size} />
    </IconContainer>
  );
}
