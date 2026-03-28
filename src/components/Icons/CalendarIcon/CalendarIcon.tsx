import React from 'react';
import Icon from '#web-components/assets/icons/calendar.svg?react';

export type CalendarIconProps = {
  className?: string,
};

export default function CalendarIcon({ className }: CalendarIconProps) {
  return (
    <Icon className={className} />
  );
}
