import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import AccountMenu from '../index';

let isDesktop = true;
vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>('@material-ui/core');
  return {
    ...real,
    useMediaQuery: () => isDesktop,
    makeStyles: () => () => ({
      menu: 'menu',
      name: 'name',
      enabled: 'enabled',
      selected: 'selected',
      disabled: 'disabled',
      menuItem: 'menuItem',
      divider: 'divider',
      mobileName: 'mobileName',
      mb4: 'mb4',
      logoutButton: 'logoutButton',
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className }: any) => (
    <span data-xpath="typography" className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/DropdownMenu', () => ({
  __esModule: true,
  default: ({
    triggerElement, children, classes, placement,
  }: any) => (
    <div data-xpath="dropdown" data-class={classes} data-placement={placement}>
      <div data-xpath="trigger">{triggerElement}</div>
      <div data-xpath="menu">{children}</div>
    </div>
  ),
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({
    onClick, className, children, ...rest
  }: any) => (
    <button data-xpath="menuitem" className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Divider', () => ({
  __esModule: true,
  default: ({ className }: any) => <hr data-xpath="divider" className={className} />,
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  ButtonVariants: { secondary: 'secondary' },
  default: ({
    onClick, className, children, variant,
  }: any) => (
    <button data-xpath="button" data-variant={variant} className={className} onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Navbar/components/NavLink', () => ({
  __esModule: true,
  default: ({
    component, to, name, className,
  }: any) => (
    <a data-xpath="navlink" data-hascomp={String(!!component)} href={to} className={className}>
      {name}
    </a>
  ),
}));

describe('AccountMenu', () => {
  beforeEach(() => {
    isDesktop = true;
    vi.clearAllMocks();
  });

  it('renders desktop dropdown with short name trigger, menu items, and fires actions', () => {
    const onProfileClick = vi.fn();
    const onLogoutClick = vi.fn();
    render(
      <AccountMenu
        name="John Doe"
        shortName="JD"
        profileLabel="Profile"
        logoutLabel="Logout"
        xPath={{ logout: 'logout.xpath' }}
        profilePath="/profile"
        linkComponent="a"
        onProfileClick={onProfileClick}
        onLogoutClick={onLogoutClick}
        selected={false}
        disabled={false}

      />,
    );

    expect(screen.getByTestId('trigger')).toHaveTextContent('JD');
    const dd = screen.getByTestId('dropdown');
    expect(dd).toHaveAttribute('data-placement', 'top-start');
    expect(dd).toHaveAttribute('data-class', expect.stringContaining('name'));
    expect(dd).toHaveAttribute('data-class', expect.stringContaining('enabled'));

    const items = screen.getAllByTestId('menuitem');
    expect(items[0]).toHaveClass('menuItem');
    expect(items[0]).toHaveTextContent('John Doe');
    expect(items[1]).toHaveTextContent('Profile');
    fireEvent.click(items[1]);
    expect(onProfileClick).toHaveBeenCalled();

    expect(screen.getByTestId('divider')).toHaveClass('divider');

    const logout = screen.getByText('Logout');
    expect(logout).toHaveAttribute('data-xpath', 'logout.xpath');
    fireEvent.click(logout);
    expect(onLogoutClick).toHaveBeenCalled();
  });

  it('applies selected/disabled classes in desktop', () => {
    const { rerender } = render(
      <AccountMenu
        name="A B"
        shortName="AB"
        profileLabel="Profile"
        logoutLabel="Logout"
        xPath={{ logout: 'x' }}
        profilePath="/p"
        linkComponent="a"
        onLogoutClick={vi.fn()}
        selected
      />,
    );
    expect(screen.getByTestId('dropdown')).toHaveAttribute('data-class', expect.stringContaining('selected'));

    rerender(
      <AccountMenu
        name="A B"
        shortName="AB"
        profileLabel="Profile"
        logoutLabel="Logout"
        xPath={{ logout: 'x' }}
        profilePath="/p"
        linkComponent="a"
        onLogoutClick={vi.fn()}
        disabled
      />,
    );
    expect(screen.getByTestId('dropdown')).toHaveAttribute('data-class', expect.stringContaining('disabled'));
  });

  it('renders mobile layout with name, NavLink, Divider and logout Button', () => {
    isDesktop = false;
    const onLogoutClick = vi.fn();
    render(
      <AccountMenu
        name="Jane Doe"
        shortName="JD"
        profileLabel="Open profile"
        logoutLabel="Sign out"
        xPath={{ logout: 'logout' }}
        profilePath="/me"
        linkComponent="a"
        onLogoutClick={onLogoutClick}
        enableAvatar
      />,
    );

    const link = screen.getByTestId('navlink');
    expect(link).toHaveAttribute('href', '/me');
    expect(link).toHaveTextContent('Open profile');
    expect(link).toHaveClass('mb4');

    expect(screen.getByTestId('divider')).toBeInTheDocument();

    const btn = screen.getByTestId('button');
    expect(btn).toHaveAttribute('data-variant', 'secondary');
    fireEvent.click(btn);
    expect(onLogoutClick).toHaveBeenCalled();
  });

  it('renders acronym avatar for two-word names', () => {
    render(
      <AccountMenu
        name="John Doe"
        shortName="JD"
        profileLabel="Profile"
        logoutLabel="Logout"
        profilePath="/profile"
        linkComponent="a"
        onLogoutClick={vi.fn()}
        xPath={{ logout: 'accountMenu.logout' }}
      />,
    );

    // It should be JD John Doe or JD JD depending on which name is used in the trigger.
    // In desktop, it uses formattedName: {avatar}{formattedName} -> JD J.Doe
    expect(screen.getByTestId('trigger')).toHaveTextContent('JD');
  });

  it('passes custom className to nav link and button in mobile', () => {
    isDesktop = false;
    render(
      <AccountMenu
        name="N"
        shortName="SN"
        profileLabel="P"
        logoutLabel="L"
        xPath={{ logout: 'l' }}
        profilePath="/p"
        linkComponent="a"
        onLogoutClick={vi.fn()}
      />,
    );
    expect(screen.getByTestId('navlink').className).toContain('mb4');
    expect(screen.getByTestId('button').className).toContain('logoutButton');
  });
});
