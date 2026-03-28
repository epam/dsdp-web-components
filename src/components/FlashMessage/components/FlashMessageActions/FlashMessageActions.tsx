import React from 'react';
import { makeStyles, Theme, useMediaQuery } from '@material-ui/core';
import IconButton from '#web-components/components/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Button, { ButtonVariants } from '#web-components/components/Button/Button';
import Typography from '#web-components/components/Typography';
import { FlashMessageProps } from 'components/FlashMessage/FlashMessage';
import styles from './FlashMessageActions.styles';

const useStyles = makeStyles(styles, { name: 'FlashMessageActions' });
type FlashMessageActionsProps = Pick<FlashMessageProps, 'hasButton' | 'buttonHandler' | 'buttonTitle' | 'onClose'>;

export default function FlashMessageActions({
  hasButton, buttonHandler, buttonTitle, onClose,
}: FlashMessageActionsProps) {
  const classes = useStyles();
  const isLessThanTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.down('tabletL'));

  if (isLessThanTabletL) {
    return (
      <>
        {hasButton && (
          <Button
            className={classes.button}
            variant={ButtonVariants.secondary}
            size="medium"
            onClick={buttonHandler}
          >
            {buttonTitle}
          </Button>
        )}
        {onClose && (
          <IconButton className={classes.close} onClick={onClose}>
            <CloseIcon />
            <Typography variant="accentSmall" className={classes.closeText}>Close</Typography>
          </IconButton>
        )}
      </>
    );
  }
  if (onClose) {
    return (
      <IconButton className={classes.close} onClick={onClose}>
        <CloseIcon />
      </IconButton>
    );
  }
  return null;
}
