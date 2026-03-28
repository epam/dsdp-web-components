import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import LinkMail from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({ link: 'link' }),
  };
});

vi.mock('#web-components/components/Icons', () => ({
  __esModule: true,
  EmailIcon: () => <i data-xpath="email-icon" />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, component, children }: any) => (
    <span data-xpath="typography" data-variant={variant} data-component={component || ''}>
      {children}
    </span>
  ),
}));

describe('LinkMail', () => {
  it('renders anchor with mailto href, EmailIcon, and email in Typography', () => {
    render(<LinkMail email="user@example.com" subject="Hi" body="Hello" />);

    const anchor = screen.getByRole('link');
    expect(anchor).toHaveAttribute('href', 'mailto:user@example.com?subject=Hi&body=Hello');
    expect(anchor).toHaveAttribute('target', '_blank');
    expect(anchor).toHaveAttribute('rel', 'noreferrer');
    expect(anchor).toHaveClass('link');

    expect(screen.getByTestId('email-icon')).toBeInTheDocument();

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'accentTiny');
    expect(typo).toHaveAttribute('data-component', 'span');
    expect(typo).toHaveTextContent('user@example.com');
  });

  it('supports subject/body with spaces and special text', () => {
    render(<LinkMail email="a@b.c" subject="My Subject" body="Line 1" />);
    const anchor = screen.getByRole('link');
    expect(anchor).toHaveAttribute('href', 'mailto:a@b.c?subject=My Subject&body=Line 1');
  });
});
