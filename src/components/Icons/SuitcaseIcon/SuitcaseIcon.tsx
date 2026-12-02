import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import { SuitcaseSimpleIcon as Icon } from '@phosphor-icons/react';

import IconContainer, { IconContainerProps } from '#web-components/components/IconContainer/IconContainer';
import styles from './SuitcaseIcon.styles';

type SuitcaseIconProps = {
  className?: string;
  size?: number;
  variant?: IconContainerProps['variant'];
};

const useStyles = makeStyles(styles, { name: 'SuitcaseIcon' });

export default function SuitcaseIcon({ className, size = 18, variant }: Readonly<SuitcaseIconProps>) {
  const classes = useStyles();
  return (
    <IconContainer variant={variant}>
      <Icon className={clsx(classes.icon, className)} size={size} />
    </IconContainer>
  );
}
