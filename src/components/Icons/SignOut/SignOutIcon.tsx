import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import { SignOutIcon as PhosphorSignOutIcon } from '@phosphor-icons/react';

import styles from './SignOutIcon.styles';

type SignOutIconProps = {
  className?: string;
  title?: string;
};

const useStyles = makeStyles(styles, { name: 'SignOutIcon' });

export default function SignOutIcon({ className, title }: Readonly<SignOutIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.root, className)} title={title}>
      <PhosphorSignOutIcon size={24} />
    </span>
  );
}
