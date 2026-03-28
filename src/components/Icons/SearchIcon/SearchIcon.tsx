import React from 'react';
import { makeStyles } from '@material-ui/core';
import Icon from '#web-components/assets/icons/search.svg?react';

import clsx from 'clsx';
import styles from './SearchIcon.styles';

const useStyles = makeStyles(styles, { name: 'SearchIcon' });

export default function SearchIcon({ className }: { className?: string }) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon />
    </span>
  );
}
