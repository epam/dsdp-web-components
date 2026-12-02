import React from 'react';
import { List } from '@phosphor-icons/react';

interface ListIconProps {
  className?: string;
  size?: number;
}

export default function ListIcon({ className, size = 24 }: Readonly<ListIconProps>) {
  return <List className={className} size={size} />;
}
