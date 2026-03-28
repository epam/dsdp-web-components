import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/grid.svg?react';

import styles from './GridIcon.styles';

type GridIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'GridIcon' });

export default function GridIconIcon({ className }: Readonly<GridIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon />
    </span>
  );
}
