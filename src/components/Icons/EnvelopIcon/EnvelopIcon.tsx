import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Envelope.svg?react';

import styles from './EnvelopIcon.styles';

type EnvelopIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'EnvelopIcon' });

export default function EnvelopIcon({ className }: Readonly<EnvelopIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon />
    </span>
  );
}
