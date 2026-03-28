import React from 'react';
import Icon from '#web-components/assets/icons/upRightArrow.svg?react';

interface Props {
  className?: string;
}

export default function UpRightArrowIcon({ className }: Props) {
  return (
    <Icon className={className} />
  );
}
