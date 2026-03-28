import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import MenuPanel from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      disabled: 'disabled',
      enabled: 'enabled',
      alignCenter: 'alignCenter',
      icon: 'icon',
      count: 'count',
      title: 'title',
      description: 'description',
    }),
  };
});

vi.mock('#web-components/components/Link', () => ({
  __esModule: true,
  default: ({
    to, component, className, children, ...rest
  }: any) => (
    <a data-xpath="link" href={to} data-hascomp={String(!!component)} className={className} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, children, ...rest
  }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className} {...rest}>
      {children}
    </span>
  ),
}));

vi.mock('@material-ui/icons/OpenInNew', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="openInNew" className={className} />,
}));

describe('MenuPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders enabled link with alignCenter when no error and count is number, shows count/title/description', () => {
    render(
      <MenuPanel
        title="Services"
        linkComponent="a"
        titleLink="/services"
        countDescription="available"
        count={42}
        hasError={false}
        unknownErrorText="N/A"
        data-xpath="menu.services"
      />,
    );

    const link = screen.getByTestId('menu.services');
    expect(link).toHaveAttribute('href', '/services');
    expect(link).toHaveAttribute('data-xpath', 'menu.services');
    expect(link.className).toContain('root');
    expect(link.className).toContain('enabled');
    expect(link.className).toContain('alignCenter');
    expect(link.className).not.toContain('disabled');

    expect(screen.getByTestId('openInNew')).toHaveClass('icon');

    const t = screen.getAllByTestId('typography');

    expect(t[0]).toHaveAttribute('data-variant', 'h1');
    expect(t[0]).toHaveTextContent('42');

    expect(t[1]).toHaveAttribute('data-variant', 'h4');
    expect(t[1]).toHaveClass('title');
    expect(t[1]).toHaveTextContent('Services');

    expect(t[2]).toHaveAttribute('data-variant', 'textSmallCompact');
    expect(t[2]).toHaveClass('description');
    expect(t[2]).toHaveTextContent('available');
  });

  it('renders error text when hasError is true and does not add alignCenter', () => {
    render(
      <MenuPanel
        title="Failed"
        linkComponent="a"
        titleLink="/failed"
        hasError
        unknownErrorText="Unknown"
        count={10}
        data-xpath="menu.services"
      />,
    );

    const link = screen.getByTestId('menu.services');
    expect(link.className).not.toContain('alignCenter');

    const t = screen.getAllByTestId('typography');
    // First typography is error text with variant h3 when hasError
    expect(t[0]).toHaveAttribute('data-variant', 'h3');
    expect(t[0]).toHaveTextContent('Unknown');

    // Title and description still rendered (description may be empty string)
    expect(t[1]).toHaveTextContent('Failed');
    expect(t[1]).toHaveAttribute('data-variant', 'h4');
    expect(t[2]).toHaveAttribute('data-variant', 'textSmallCompact');
  });

  it('applies disabled class when disabled=true', () => {
    render(
      <MenuPanel
        title="Disabled"
        linkComponent="a"
        titleLink="/d"
        disabled
        data-xpath="menu.services"
      />,
    );

    const link = screen.getByTestId('menu.services');
    expect(link.className).toContain('disabled');
    expect(link.className).not.toContain('enabled');
  });

  it('keeps alignCenter when count is not a number', () => {
    // no numeric count -> alignCenter applied and no count typography rendered
    render(
      <MenuPanel
        title="NoCount"
        linkComponent="a"
        titleLink="/nc"
        hasError={false}
        data-xpath="menu.services"
      />,
    );

    const link = screen.getByTestId('menu.services');
    expect(link.className).toContain('alignCenter');

    const variants = screen.getAllByTestId('typography').map((n) => n.getAttribute('data-variant'));
    expect(variants).toContain('h4');
    expect(variants).toContain('textSmallCompact');
    expect(variants).not.toContain('h1');
  });
});
