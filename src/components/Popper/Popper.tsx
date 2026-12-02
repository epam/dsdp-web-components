import React, { useCallback } from 'react';
import {
  ClickAwayListener,
  Grow,
  makeStyles,
  Paper,
  Popper as MuiPopper,
  useTheme,
} from '@material-ui/core';
import clsx from 'clsx';
import { PopperProps } from '#web-components/types/popper';

import styles from './Popper.styles';

export const DEFAULT_TIMEOUT = 300;

const useStyles = makeStyles(styles, { name: 'Popper' });

export default function Popper(props: PopperProps) {
  const {
    anchorEl, children, open, onClose, placement, timeout = DEFAULT_TIMEOUT, fullWidth, disablePortal, className,
    offsetTop, disableFlip = false,
  } = props;
  const classes = useStyles(props);
  const theme = useTheme();

  const handleClose = useCallback(() => {
    onClose(false);
  }, [onClose]);

  return (
    <MuiPopper
      open={open}
      anchorEl={anchorEl.current}
      placement={placement}
      disablePortal={disablePortal}
      transition
      popperOptions={{
        modifiers: {
          flip: {
            enabled: !disableFlip,
          },
          offset: {
            offset: `0, ${offsetTop ? theme.spacing(offsetTop) : theme.spacing(1 / 2)}`,
            enabled: true,
          },
          customStylesModifier: { // Your custom modifier
            enabled: true,
            order: 850,
            fn: (data: { instance: { reference: HTMLElement, popper: HTMLElement } }) => {
              const { instance } = data; // Popper instance
              const { reference, popper } = instance; // Reference and popper elements

              if (fullWidth && reference && popper) {
                const targetWidth = `${reference.offsetWidth}px`;
                if (popper.style.width !== targetWidth) {
                  popper.style.width = targetWidth;
                  instance.scheduleUpdate();
                }
              }
              return data;
            },
          },
        },
      }}
      className={clsx(classes.root, className)}
    >
      <Grow
        in={open}
        {...(open ? { timeout } : {})}
      >
        <Paper className={classes.paper}>
          <ClickAwayListener onClickAway={handleClose}>
            {children}
          </ClickAwayListener>
        </Paper>
      </Grow>
    </MuiPopper>
  );
}
