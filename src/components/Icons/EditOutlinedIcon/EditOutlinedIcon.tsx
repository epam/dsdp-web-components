import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/editOutlined.svg?react';

import styles from './EditOutlinedIcon.styles';

const useStyles = makeStyles(styles, { name: 'EditOutlinedIcon' });

export default function EditOutlinedIcon({ className }: Readonly<{ className?: string }>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.editIcon, className)}>
      <Icon />
    </span>
  );
}
