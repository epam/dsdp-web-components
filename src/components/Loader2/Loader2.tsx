import React from 'react';
import clsx from 'clsx';
import WebComponentLoader from '#web-components/components/Loader';
import { CircularProgress, makeStyles } from '@material-ui/core';
import styles from './Loader2.styles';

const useStyles = makeStyles(styles, { name: 'Loader2' });

interface LoaderProps {
  className?: string;
  show?: boolean;
  description?: string;
  'data-xpath'?: string;
}

export default function Loader2({
  className, show, description, 'data-xpath': dataXPath,
}: Readonly<LoaderProps>) {
  const classes = useStyles();

  return (
    <WebComponentLoader
      show={show}
      showLoaderContent
      disableAnimation
      className={clsx(classes.root, className)}
      description={description}
      descriptionClassName={classes.description}
      data-xpath={dataXPath}
      loaderIcon={(
        <div className={classes.loaderIconWrapper}>
          <CircularProgress variant="determinate" value={100} thickness={3} size={54} className={classes.track} />
          <CircularProgress variant="indeterminate" thickness={3} size={54} className={classes.progress} />
        </div>
      )}
    />
  );
}
