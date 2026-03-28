import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/caretDown.svg?react';

import styles from './CaretDownIcon.styles';

type CaretDownIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'CaretDownIcon' });

export default function CaretDownIcon({ className, title }: Readonly<CaretDownIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
