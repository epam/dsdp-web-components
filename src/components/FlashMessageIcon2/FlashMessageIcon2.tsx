import React from 'react';
import { Status } from 'reapop';
import {
  InfoIcon2, ErrorIcon2, WarningIcon, SuccessIcon,
} from '#web-components/components/Icons';

interface FlashMessageIcon2Props {
  status: Status | 'service' | 'message';
  customIcon?: React.ElementType;
  className?: string;
}

const FlashMessageIcon2: React.FC<FlashMessageIcon2Props> = (props: FlashMessageIcon2Props) => {
  const { status, customIcon: CustomIcon, className = undefined } = props;

  if (CustomIcon) {
    return <CustomIcon size={24} className={className} />;
  }

  switch (status) {
    case 'info':
      return <InfoIcon2 size={24} className={className} />;
    case 'error':
      return <ErrorIcon2 size={24} className={className} />;
    case 'warning':
      return <WarningIcon size={24} className={className} />;
    case 'success':
      return <SuccessIcon size={24} className={className} />;
    case 'service':
      return <InfoIcon2 size={24} className={className} />;
    case 'message':
      return <InfoIcon2 size={24} className={className} />;
    default:
      return null;
  }
};

export default FlashMessageIcon2;
