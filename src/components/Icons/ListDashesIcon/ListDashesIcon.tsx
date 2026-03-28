import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/listDashes.svg?react';

import styles from './ListDashesIcon.styles';

type ListDashesIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'ListDashesIcon' });

export default function ListDashesIcon({ className, title }: Readonly<ListDashesIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
