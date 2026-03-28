import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/edit.svg?react';

import styles from './EditIcon.styles';

const useStyles = makeStyles(styles, { name: 'EditIcon' });

export default function EditIcon({ className }) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.editIcon, className)}>
      <Icon />
    </span>
  );
}
