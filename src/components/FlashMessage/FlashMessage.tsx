import { makeStyles, Theme, useMediaQuery } from '@material-ui/core';
import React from 'react';
import { Status } from 'reapop';
import clsx from 'clsx';
import get from 'lodash/get';
import Button, { ButtonVariants } from '#web-components/components/Button/Button';
import Typography from '#web-components/components/Typography';
import styles from './FlashMessage.styles';
import FlashMessageIcon from './components/FlashMessageIcon';
import FlashMessageActions from './components/FlashMessageActions';

export enum ViewType {
  notification,
  plain,
}

export interface FlashMessageProps {
  status: Status | 'service' | 'message';
  title?: string;
  size?: 'large' | 'medium' | 'small';
  message?: string | React.ReactNode;
  viewType?: ViewType;
  hideIcon?: boolean;
  onClose?: () => void;
  hasButton?: boolean;
  buttonTitle?: string;
  buttonHandler?: () => void;
  customIcon?: React.ElementType;
  className?: string;
  iconsComponent?: React.ElementType<{ status: Status | 'service' | 'message' }>;
  xpathConfig?: {
    messageBlock?: string,
    titleBlock?: string,
  };
}

const useStyles = makeStyles(styles, { name: 'FlashMessage' });

const titleVariants = {
  large: 'h5',
  medium: 'h6',
  small: 'h6',
};

const messageVariants = {
  large: 'textBig',
  medium: 'textRegular',
  small: 'textSmallCompact',
};

function FlashMessage({
  status,
  size,
  title,
  message,
  hideIcon,
  onClose,
  hasButton,
  buttonTitle,
  iconsComponent,
  buttonHandler,
  customIcon,
  viewType = ViewType.plain,
  xpathConfig,
  className,
}: Readonly<FlashMessageProps>) {
  const classes = useStyles();
  const isLessThanTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.down('tabletL'));
  const IconComponent = iconsComponent || FlashMessageIcon;

  return (
    <div className={clsx(classes.root, className, {
      [classes.info]: status === 'info',
      [classes.error]: status === 'error',
      [classes.warning]: status === 'warning',
      [classes.success]: status === 'success',
      [classes.service]: status === 'service',
      [classes.messageStatus]: status === 'message',
      [classes.plain]: viewType === ViewType.plain,
      [classes.notification]: viewType === ViewType.notification,
    })}
    >
      {!hideIcon && <IconComponent status={status} customIcon={customIcon} className={classes.icon} />}
      <div className={classes.content}>
        {title && (
          <Typography
            data-xpath={xpathConfig?.titleBlock}
            className={classes.title}
            variant={get(titleVariants, size || '') || (viewType === ViewType.plain ? 'h5' : 'h6')}
          >
            {title}
          </Typography>
        )}

        {message && (
          <div
            className={clsx({
              [classes.message]: title,
              [classes.plainMessage]: viewType === ViewType.plain,
            })}
            data-xpath={xpathConfig?.messageBlock}
          >
            {typeof message === 'string' && (
              <Typography
                data-xpath={xpathConfig?.titleBlock}
                variant={get(messageVariants, size || '') || 'textSmallCompact'}
              >
                {message}
              </Typography>
            )}
            {typeof message !== 'string' && message}
            {(hasButton && !isLessThanTabletL) && (
              <Button
                className={classes.button}
                variant={ButtonVariants.secondary}
                size="medium"
                onClick={buttonHandler}
              >
                {buttonTitle}
              </Button>
            )}
          </div>
        )}
      </div>
      <FlashMessageActions
        buttonHandler={buttonHandler}
        buttonTitle={buttonTitle}
        hasButton={hasButton}
        onClose={onClose}
      />
    </div>
  );
}

export default FlashMessage;
