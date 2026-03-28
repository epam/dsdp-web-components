import React from 'react';
import EmojiIcon from '../EmojiIcon';
import { EmojiIconProps } from '../EmojiIcon/EmojiIcon';

export default function ServiceIcon(props: Omit<EmojiIconProps, 'children'> = {}) {
  return (
    <EmojiIcon {...props}>🛠️</EmojiIcon>
  );
}
