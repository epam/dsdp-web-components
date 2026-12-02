import { makeStyles } from '@material-ui/core';
import React from 'react';
import clsx from 'clsx';
import styles from './IconContainer.styles';

export interface IconContainerProps {
  className?: string;
  children: React.ReactNode;
  classes?: Partial<ReturnType<typeof useStyles>>
  variant?: 'filled';
}

const useStyles = makeStyles(styles, { name: 'IconContainer' });

export default function IconContainer(props: Readonly<IconContainerProps>) {
  const { className, children, variant } = props;
  const localClasses = useStyles(props);
  if (variant === 'filled') {
    return (
      <span className={clsx(localClasses.root, className)}>
        {children}
      </span>
    );
  }
  return children;
}
