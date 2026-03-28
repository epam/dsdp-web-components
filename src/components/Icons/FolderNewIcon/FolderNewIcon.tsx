import React from 'react';
import { makeStyles } from '@material-ui/core';

import clsx from 'clsx';
import Icon from '#web-components/assets/icons/newFolder.svg?react';
import styles from './FolderNew.styles';

const useStyles = makeStyles(styles, { name: 'FolderNewIcon' });

export default function FolderNewIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <div className={clsx(classes.root, className)}>
      <Icon />
    </div>
  );
}
