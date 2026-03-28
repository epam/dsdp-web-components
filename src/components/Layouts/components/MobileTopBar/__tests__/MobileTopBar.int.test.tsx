import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import {
  render, screen, fireEvent, within,
} from '#shared/utils/testUtils';
import MobileTopBar from '../index';

let isTabletUp = false;

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  function Drawer({
    anchor, open, onClose, children, ...rest
  }: any) {
    if (!open) return null;
    return (
      <div data-xpath="drawer" data-anchor={anchor} {...rest}>
        <div data-xpath="drawer-content">{children}</div>
        <button type="button" data-xpath="drawer-close" onClick={(e) => onClose?.(e)}>x</button>
      </div>
    );
  }
  return {
    ...real,
    Drawer,
    useMediaQuery: () => isTabletUp,
  };
});

vi.mock('../SidebarContent', () => ({
  __esModule: true,
  default: ({
    logo, navLinks, menu, registryName,
  }: any) => (
    <div data-xpath="sidebar-content">
      <div data-xpath="sc-registry">{registryName || ''}</div>
      <div data-xpath="sc-logo">{logo}</div>
      <div data-xpath="sc-nav">{navLinks}</div>
      <div data-xpath="sc-menu">{menu}</div>
    </div>
  ),
}));

describe('MobileTopBar', () => {
  const logo = <div data-xpath="logo-node">LOGO</div>;
  const navLinks = <div data-xpath="nav-node">NAV</div>;
  const menu = <div data-xpath="menu-node">MENU</div>;
  const topbarChild = <div data-xpath="topbar-child">TOPBAR_CHILD</div>;

  beforeEach(() => {
    isTabletUp = false;
  });

  it('renders logo and children; menu button hidden when showNavigation=false', () => {
    render(
      <MobileTopBar
        logo={logo}
        navLinks={navLinks}
        menu={menu}
        showNavigation={false}
        registryName="REG"
      >
        {topbarChild}
      </MobileTopBar>,
    );

    expect(screen.getByTestId('logo-node')).toBeInTheDocument();
    expect(screen.getByTestId('topbar-child')).toBeInTheDocument();
    // no menu button when navigation disabled
    expect(screen.queryByTestId('menu-button')).toBeNull();
  });

  it('opens Drawer (anchor=top on mobile); passes SidebarContent props and registryName', () => {
    isTabletUp = false; // mobile

    render(
      <MobileTopBar
        logo={logo}
        navLinks={navLinks}
        menu={menu}
        showNavigation
        registryName="My Registry"
      >
        {topbarChild}
      </MobileTopBar>,
    );

    const headerButtons = screen.getAllByRole('button');
    headerButtons.forEach((b) => fireEvent.click(b));

    const drawer = screen.getByTestId('drawer');
    expect(drawer).toHaveAttribute('data-anchor', 'top');

    const dc = within(drawer).getByTestId('drawer-content');
    expect(within(dc).getByText('My Registry')).toBeInTheDocument(); // registry

    expect(within(dc).getByTestId('logo-node')).toBeInTheDocument();
    expect(within(dc).getByTestId('nav-node')).toHaveTextContent('NAV');
    expect(within(dc).getByTestId('menu-node')).toHaveTextContent('MENU');
  });

  it('closes Drawer via "drawer-close" and via content area when CloseIcon button is not directly accessible', () => {
    render(
      <MobileTopBar
        logo={logo}
        navLinks={navLinks}
        menu={menu}
        showNavigation
        registryName="X"
      >
        {topbarChild}
      </MobileTopBar>,
    );

    screen.getAllByRole('button').forEach((b) => fireEvent.click(b));
    const drawer = screen.getByTestId('drawer');

    fireEvent.click(within(drawer).getByTestId('drawer-close'));
    expect(screen.queryByTestId('drawer')).toBeNull();

    screen.getAllByRole('button').forEach((b) => fireEvent.click(b));
    const reopened = screen.getByTestId('drawer');
    const dc = within(reopened).getByTestId('drawer-content');

    const contentButtons = within(dc).queryAllByRole('button');
    if (contentButtons.length) {
      fireEvent.click(contentButtons[0]);
    } else {
      fireEvent.click(within(dc).getByTestId('logo-node'));
    }
    expect(screen.queryByTestId('drawer')).toBeNull();
  });

  it('uses right anchor when tablet and up (useMediaQuery returns true)', () => {
    isTabletUp = true;

    render(
      <MobileTopBar
        logo={logo}
        navLinks={navLinks}
        menu={menu}
        showNavigation
        registryName="R"
      >
        {topbarChild}
      </MobileTopBar>,
    );

    screen.getAllByRole('button').forEach((b) => fireEvent.click(b));

    const drawer = screen.getByTestId('drawer');
    expect(drawer).toHaveAttribute('data-anchor', 'right');
  });
});
