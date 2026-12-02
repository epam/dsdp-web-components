import React, { useState, useEffect } from 'react';
import { Box, makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import { ClockCountdownIcon } from '@phosphor-icons/react';
import Typography from '#web-components/components/Typography';
import styles from './CountdownTimer.styles';

const DEFAULT_SECONDS = 600;

export interface CountdownTimerProps {
  className?: string;
  onExpire?: () => void;
  initialSeconds?: number;
}

const useStyles = makeStyles(styles, { name: 'CountdownTimer' });

export default function CountdownTimer({ className, onExpire, initialSeconds = DEFAULT_SECONDS }: Readonly<CountdownTimerProps>) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const classes = useStyles();

  useEffect(() => {
    if (seconds <= 0) {
      onExpire?.();
      return undefined;
    }
    const id = setInterval(() => {
      setSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [seconds, onExpire]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <Box className={clsx(classes.root, className)}>
      <ClockCountdownIcon size={20} className={classes.icon} />
      <Typography variant="h5" component="span" className={classes.time}>
        {display}
      </Typography>
    </Box>
  );
}