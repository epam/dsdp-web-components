import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';

import Icon from '#web-components/assets/icons/AllertIcon.svg?react';
import styles from './AllertIcon.styles';

type AllertIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'AllertIcon' });

export default function AllertIcon({ className }: Readonly<AllertIconProps>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
