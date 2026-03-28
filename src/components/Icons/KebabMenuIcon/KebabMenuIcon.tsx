import React from 'react';
import Icon from '#web-components/assets/icons/kebabMenu.svg?react';

interface KebabMenuIconProps {
  className?: string;
}
export default function KebabMenuIcon({ className }: KebabMenuIconProps) {
  return (
    <Icon className={className} />
  );
}
