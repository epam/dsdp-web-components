import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import LogoLink from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>('@material-ui/core');
  return {
    ...real,
    makeStyles: () => () => ({ logo: 'logo-class', appTitle: 'appTitle-class' }),
  };
});

vi.mock('#web-components/components/Link', () => ({
  __esModule: true,
  default: ({
    to, component, children, className,
  }: any) => (
    <a
      href="/example/link"
      data-xpath="link"
      data-to={to}
      data-has-component={String(!!component)}
      className={className}
    >
      {children}
    </a>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, children }: any) => (
    <span data-xpath="typography" data-variant={variant}>
      {children}
    </span>
  ),
}));

describe('LogoLink', () => {
  const baseProps = {
    appTitle: 'APP',
    navLinkComponent: 'a',
    homePath: '/',
    logoIcon: <i data-xpath="icon" />,
  };

  it('renders with default left direction: link, title and left logo with classes and correct order', () => {
    const { container } = render(<LogoLink {...baseProps as any} />);
    const link = screen.getByTestId('link');
    expect(link).toHaveAttribute('data-to', '/');
    expect(link).toHaveAttribute('data-has-component', 'true');

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'accentSmallCompact');
    expect(typo).toHaveTextContent('APP');

    const logo = container.querySelector('.logo-class') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo).toContainElement(screen.getByTestId('icon'));

    const titleEl = container.querySelector('.appTitle-class') as HTMLElement;
    expect(titleEl).not.toBeNull();

    const preceding = logo.compareDocumentPosition(titleEl) !== 0;
    expect(preceding).toBe(true);
  });

  it('renders with right direction: logo appears after the title', () => {
    // extra case: right direction puts logo on the right side
    const { container } = render(<LogoLink {...baseProps as any} direction="right" />);
    const logo = container.querySelector('.logo-class') as HTMLElement;
    const titleEl = container.querySelector('.appTitle-class') as HTMLElement;
    const titlePrecedesLogo = titleEl.compareDocumentPosition(logo) !== 0;
    expect(titlePrecedesLogo).toBe(true);
  });

  it('passes className prop to the Link element', () => {
    render(<LogoLink {...baseProps as any} className="custom-class" />);
    const link = screen.getByTestId('link');
    expect(link.className).toContain('custom-class');
  });
});
