import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import NavLink from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root-class',
      enabled: 'enabled-class',
      selected: 'selected-class',
      disabled: 'disabled-class',
      icon: 'icon-class',
      name: 'name-class',
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('NavLink', () => {
  it('renders enabled state with classes, forwards to and component props, no icon by default', () => {
    const { container } = render(
      <NavLink
        name="Dashboard"
        component="a"
        to="/home"
        className="extra"
      />,
    );

    const anchor = container.querySelector('a') as HTMLElement;
    expect(anchor).toBeInTheDocument();
    expect(anchor.getAttribute('to')).toBe('/home');
    expect(anchor.className).toContain('root-class');
    expect(anchor.className).toContain('enabled-class');
    expect(anchor.className).toContain('extra');
    expect(anchor.className).not.toContain('selected-class');
    expect(anchor.className).not.toContain('disabled-class');

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'accentTiny');
    expect(typo).toHaveClass('name-class');
    expect(typo).toHaveTextContent('Dashboard');

    expect(container.querySelector('.icon-class')).toBeNull();
  });

  it('renders selected state and shows icon when provided', () => {
    const { container } = render(
      <NavLink
        name="Settings"
        component="a"
        to="/settings"
        selected
        icon={<svg data-xpath="icon" />}
      />,
    );

    const anchor = container.querySelector('a') as HTMLElement;
    expect(anchor.className).toContain('root-class');
    expect(anchor.className).toContain('selected-class');
    expect(anchor.className).not.toContain('enabled-class');
    expect(anchor.className).not.toContain('disabled-class');

    const iconWrap = container.querySelector('.icon-class') as HTMLElement;
    expect(iconWrap).toBeInTheDocument();
    expect(iconWrap).toContainElement(screen.getByTestId('icon'));
  });

  it('renders disabled state and applies disabled class', () => {
    // extra case: disabled state should not have enabled/selected classes
    const { container } = render(
      <NavLink
        name="Disabled"
        component="a"
        to="/disabled"
        disabled
      />,
    );

    const anchor = container.querySelector('a') as HTMLElement;
    expect(anchor.className).toContain('disabled-class');
    expect(anchor.className).not.toContain('enabled-class');
    expect(anchor.className).not.toContain('selected-class');
  });
});
