import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/listStar.svg?react';

import styles from './ListStarIcon.styles';

type ListStarIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'ListStarIcon' });

export default function ListStarIcon({ className, title }: Readonly<ListStarIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <Icon />
    </span>
  );
}
