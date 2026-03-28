import React from 'react';
import { Status } from 'reapop';

import {
  NotificationErrorIcon as ErrorIcon,
  NotificationSuccessIcon as SuccessIcon,
  NotificationWarningIcon as WarningIcon,
  PointUpIcon,
  ServiceIcon,
} from '#web-components/components/Icons';
import EmojiIcon from '#web-components/components/Icons/EmojiIcon';

interface FlashMessageIconProps {
  status: Status | 'service' | 'message';
  customIcon?: React.ElementType;
  className?: string;
}

const FlashMessageIcon: React.FC<FlashMessageIconProps> = (props: FlashMessageIconProps) => {
  const { status, customIcon: CustomIcon, className = undefined } = props;

  if (CustomIcon) {
    return <CustomIcon size={36} className={className} />;
  }

  switch (status) {
    case 'info':
      return <PointUpIcon size={36} className={className} />;
    case 'error':
      return <ErrorIcon size={36} className={className} />;
    case 'warning':
      return <WarningIcon size={36} className={className} />;
    case 'success':
      return <SuccessIcon size={36} className={className} />;
    case 'service':
      return <ServiceIcon size={36} className={className} />;
    case 'message':
      return <EmojiIcon size={36} className={className} variant="accentXL">✉️</EmojiIcon>;
    default:
      return null;
  }
};

export default FlashMessageIcon;
