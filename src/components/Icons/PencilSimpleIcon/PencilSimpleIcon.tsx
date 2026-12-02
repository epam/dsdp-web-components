import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/PencilSimple.svg?react';

import styles from './PencilSimpleIcon.styles';

type PencilSimpleIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'PencilSimpleIcon' });

export default function PencilSimpleIcon({ className }: Readonly<PencilSimpleIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon />
    </span>
  );
}
