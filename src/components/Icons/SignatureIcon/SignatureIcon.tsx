import React from 'react';
import { makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import Icon from '#web-components/assets/icons/Signature.svg?react';

import styles from './SignatureIcon.styles';

type SignatureIconProps = {
  className?: string;
};

const useStyles = makeStyles(styles, { name: 'SignatureIcon' });

export default function SignatureIcon({ className }: Readonly<SignatureIconProps>) {
  const classes = useStyles();
  return (
    <span className={clsx(classes.icon, className)}>
      <Icon />
    </span>
  );
}
