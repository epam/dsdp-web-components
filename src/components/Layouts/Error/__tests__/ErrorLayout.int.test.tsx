import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import ErrorLayout from '../index';

vi.mock('#web-components/components/Layouts/Standard', () => ({
  __esModule: true,
  default: ({
    title, backLink, sidebar, topbar, children,
  }: any) => (
    <div data-xpath="standard" data-title={title} data-back-title={backLink?.title} data-back-path={backLink?.path}>
      <div data-xpath="sidebar">{!!sidebar?.logo && 'logo'}</div>
      <div data-xpath="topbar">{!!topbar && 'topbar'}</div>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/Navbar/components/LogoLink', () => ({
  __esModule: true,
  default: ({
    appTitle, homePath, direction, logoIcon,
  }: any) => (
    <div data-xpath="logo-link" data-title={appTitle} data-home={homePath} data-direction={direction}>
      {logoIcon ? 'icon' : 'no-icon'}
    </div>
  ),
}));

vi.mock('#web-components/components/Icons', () => ({
  __esModule: true,
  ArrowLeftIcon: () => <svg data-xpath="arrow-left" />,
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({ to, children, onClick }: any) => (
    <button data-xpath="inline-btn" data-to={to} onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: ({ onClick, children }: any) => (
    <button data-xpath="btn" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/FlashMessage', () => {
  function Comp({
    viewType, status, title, className, message,
  }: any) {
    return (
      <div data-xpath="flash" data-view={viewType} data-status={status} data-title={title} className={className}>
        {message}
      </div>
    );
  }
  Comp.ViewType = { plain: 'plain' };
  return { __esModule: true, default: Comp, ViewType: { plain: 'plain' } };
});

vi.mock('#web-components/components/Layouts/Error/components/SystemErrorDescription', () => ({
  __esModule: true,
  default: ({ fields }: any) => <div data-xpath="system-desc">{fields?.length}</div>,
}));

vi.mock('#web-components/components/Layouts/Error/components/EmailSupportError', () => ({
  __esModule: true,
  default: ({ description, mail, errorData }: any) => (
    <div data-xpath="email-support" data-desc={description} data-email={mail?.email} data-count={errorData?.length} />
  ),
}));

vi.mock('#web-components/components/Grid', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-xpath="grid">{children}</div>,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath={`typography-${variant}`} className={className}>
      {children}
    </span>
  ),
}));

const base = {
  reloadButtonCaption: 'Reload',
  defaultErrorTitle: 'Default Error',
  defaultBackLinkTitle: 'Back default',
  defaultMessage: 'Default message',
  defaultDescription: 'Default description',
  onBackLinkClick: vi.fn(),
  navLinkComponent: 'a',
  appTitle: 'APP',
  registryName: 'REG',
  registryFullName: 'REG FULL',
  homePath: '/home',
  logoIcon: <i />,
  topbar: <div data-xpath="topbar-slot" />,
};

describe('ErrorLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with refresh button and inline back button, uses componentProps values', () => {
    const error = {
      message: 'Oops',
      componentProps: {
        title: 'Error title',
        backLinkTitle: 'Go back',
        backLink: '/return',
        hasRefreshBtn: true,
        hideNavigation: false,
        description: 'Desc text',
      },
    };

    render(<ErrorLayout {...base as any} error={error as any} />);
    expect(screen.getByTestId('standard')).toHaveAttribute('data-title', 'Error title');
    expect(screen.getByTestId('typography-h4')).toHaveTextContent('Oops');
    expect(screen.getByTestId('typography-textRegular')).toHaveTextContent('Desc text');
    expect(screen.getByTestId('inline-btn')).toHaveTextContent('Go back');
    expect(screen.getByTestId('inline-btn')).toHaveAttribute('data-to', '/return');
  });

  it('renders single back button and calls onBackLinkClick with homePath when refresh not requested', () => {
    const error = {
      message: '',
      componentProps: {},
    };
    render(<ErrorLayout {...base as any} error={error as any} />);
    fireEvent.click(screen.getByTestId('btn'));
    expect(base.onBackLinkClick).toHaveBeenCalledWith('/home');
    expect(screen.queryByTestId('inline-btn')).toBeNull();
    expect(screen.getByTestId('standard')).toHaveAttribute('data-back-title', 'Back default');
    expect(screen.getByTestId('standard')).toHaveAttribute('data-back-path', '/home');
  });

  it('renders system and support error blocks only when both provided', () => {
    const error = {
      message: 'm',
      componentProps: { hasRefreshBtn: true },
    };
    const systemError = {
      title: 'Sys',
      fields: [{ name: 'n1', value: 'v1' }, { name: 'n2', value: 'v2' }],
    };
    const supportEmail = {
      title: 'Support',
      description: 'Help',
      email: 'x@y',
      subject: 'subj',
      body: 'body',
    };

    const { rerender } = render(<ErrorLayout
      {...base as any}
      error={error as any}
      systemError={systemError as any}
      supportEmail={supportEmail as any}
    />);
    expect(screen.getAllByTestId('flash').length).toBe(2);
    expect(screen.getByTestId('system-desc')).toHaveTextContent('2');
    expect(screen.getByTestId('email-support')).toHaveAttribute('data-email', 'x@y');

    // extra case: hidden when one is missing
    rerender(<ErrorLayout {...base as any} error={error as any} systemError={systemError as any} />);
    expect(screen.queryByTestId('system-desc')).toBeNull();
    expect(screen.queryByTestId('email-support')).toBeNull();
  });
});
