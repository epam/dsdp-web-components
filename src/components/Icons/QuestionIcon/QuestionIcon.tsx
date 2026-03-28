import React from 'react';
import Icon from '#web-components/assets/icons/question.svg?react';

type QuestionIconProps = {
  className?: string;
};

export default function QuestionIcon({ className }: QuestionIconProps) {
  return (
    <span className={className}>
      <Icon />
    </span>
  );
}
