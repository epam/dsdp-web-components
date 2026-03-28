import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import ErrorLayoutHeader from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    Box: ({ className, children, ...rest }: any) => (
      <div data-xpath="box" data-class={className || ''} {...rest}>
        {children}
      </div>
    ),
    makeStyles: () => () => ({ container: 'container-class', box: 'box-class' }),
  };
});

vi.mock('#web-components/components/Container', () => ({
  __esModule: true,
  default: ({ classes, children }: any) => (
    <div data-xpath="container" data-root-class={classes?.root || ''}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/Navbar', () => ({
  __esModule: true,
  default: ({ disableBackground, children }: any) => (
    <div data-xpath="navbar" data-disable={String(!!disableBackground)}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/LinkBack', () => ({
  __esModule: true,
  default: ({ to, title, component }: any) => (
    <a href="/test/url" data-xpath="linkback" data-to={to} data-title={title} data-component={String(!!component)}>
      LinkBack
    </a>
  ),
}));

vi.mock('#web-components/components/Navbar/components/LogoLink', () => ({
  __esModule: true,
  default: ({
    direction, logoIcon, navLinkComponent, appTitle, homePath,
  }: any) => (
    <div
      data-xpath="logo-link"
      data-direction={direction}
      data-has-icon={String(!!logoIcon)}
      data-component={String(!!navLinkComponent)}
      data-title={appTitle}
      data-home={homePath}
    />
  ),
}));

describe('ErrorLayoutHeader', () => {
  const baseProps = {
    link: '/back',
    title: 'Go back',
    navLinkComponent: 'a',
    appTitle: 'APP',
    homePath: '/',
    logoIcon: <i />,
  };

  it('renders container with classes, navbar disabled background, LinkBack and LogoLink with proper props', () => {
    render(<ErrorLayoutHeader {...baseProps as any} />);
    expect(screen.getByTestId('container')).toHaveAttribute('data-root-class', 'container-class');
    const boxes = screen.getAllByTestId('box');
    expect(boxes.some((el) => el.getAttribute('data-class') === 'box-class')).toBe(true);
    expect(screen.getByTestId('navbar')).toHaveAttribute('data-disable', 'true');

    const link = screen.getByTestId('linkback');
    expect(link).toHaveAttribute('data-to', '/back');
    expect(link).toHaveAttribute('data-title', 'Go back');
    expect(link).toHaveAttribute('data-component', 'true');

    const logo = screen.getByTestId('logo-link');
    expect(logo).toHaveAttribute('data-direction', 'right');
    expect(logo).toHaveAttribute('data-has-icon', 'true');
    expect(logo).toHaveAttribute('data-component', 'true');
    expect(logo).toHaveAttribute('data-title', 'APP');
    expect(logo).toHaveAttribute('data-home', '/');
  });

  it('hides LinkBack when hideNavigation is true', () => {
    // extra case: hideNavigation disables back link rendering
    render(<ErrorLayoutHeader {...baseProps as any} hideNavigation />);
    expect(screen.queryByTestId('linkback')).toBeNull();
  });
});
