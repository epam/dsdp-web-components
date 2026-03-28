import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import FieldError from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      errorBox: 'errorBox',
      textError: 'textError',
    }),
    Box: ({
      component = 'div', className, children, ...rest
    }: any) => {
      const Tag = component;
      return (
        <Tag data-xpath="box" data-component={String(component)} className={className} {...rest}>
          {children}
        </Tag>
      );
    },
  };
});

vi.mock('#web-components/components/Icons/ErrorIcon', () => ({
  __esModule: true,
  default: () => <i data-xpath="error-icon" />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('FieldError', () => {
  it('renders error icon and message with correct classes and variant', () => {
    const error = { message: 'Validation failed' } as any;
    render(<FieldError error={error} />);

    const box = screen.getByTestId('box');
    expect(box).toHaveAttribute('data-component', 'span');
    expect(box.className).toContain('errorBox');

    expect(screen.getByTestId('error-icon')).toBeInTheDocument();

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'textTiny');
    expect(typo).toHaveClass('textError');
    expect(typo).toHaveTextContent('Validation failed');
  });

  it('supports different error message text', () => {
    // extra case: different message content renders correctly
    const error = { message: 'Something went wrong' } as any;
    render(<FieldError error={error} />);
    expect(screen.getByTestId('typography')).toHaveTextContent('Something went wrong');
  });
});
