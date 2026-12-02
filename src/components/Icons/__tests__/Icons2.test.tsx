import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '#shared/utils/testUtils';
import {
  AllertIcon,
  EnvelopIcon,
  ErrorIcon,
  InfoIcon,
  ListIcon,
  NotificationMessageIcon,
  PencilSimpleIcon,
  SuccessIcon,
  SuitcaseIcon,
  UserIcon,
  WarningIcon,
} from '../index';

const icons = {
  AllertIcon,
  EnvelopIcon,
  ErrorIcon,
  InfoIcon,
  ListIcon,
  NotificationMessageIcon,
  PencilSimpleIcon,
  SuccessIcon,
  SuitcaseIcon,
  UserIcon,
  WarningIcon,
};

describe('Icons (second set)', () => {
  it.each(Object.entries(icons))('renders %s as an svg', (_name, Icon) => {
    const { container } = render(<Icon />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it.each(Object.entries(icons))('renders %s with an explicit size', (_name, Icon) => {
    const { container } = render(<Icon size={32} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
