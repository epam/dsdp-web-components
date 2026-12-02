import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Info2.svg?react';

import styles from './InfoIcon2.styles';

type InfoIcon2Props = {
  className?: string;
  size?: number | string;
};

const useStyles = makeStyles(styles, { name: 'InfoIcon2' });

export default function InfoIcon2({ className, size = 19.5 }: Readonly<InfoIcon2Props>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon width={size} height={size} />
    </span>
  );
}
