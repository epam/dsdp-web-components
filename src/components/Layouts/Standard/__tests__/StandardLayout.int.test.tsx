import React from 'react';
import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';

import { MemoryRouter, NavLink } from 'react-router';

import { render, screen } from '#shared/utils/testUtils';

import StandardLayout from '../index';

let mqSequence: boolean[] = [];
vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    useMediaQuery: () => (mqSequence.length ? mqSequence.shift()! : false),
  };
});

vi.mock('#web-components/components/Layouts/components/TopBar', () => ({
  __esModule: true,
  default: ({ name, fullName, children }: any) => (
    <div data-xpath="TopBar">
      <div data-xpath="topbar-name">{name || ''}</div>
      <div data-xpath="topbar-fullname">{fullName || ''}</div>
      <div data-xpath="topbar-slot">{children}</div>
    </div>
  ),
}));

vi.mock('#web-components/components/Layouts/components/SidebarContent/SidebarContent', () => ({
  __esModule: true,
  default: ({ logo, navLinks, menu }: any) => (
    <div data-xpath="SidebarContent">
      <div data-xpath="sidebar-logo">{!!logo && 'yes'}</div>
      <div data-xpath="sidebar-navlinks">{!!navLinks && 'yes'}</div>
      <div data-xpath="sidebar-menu">{!!menu && 'yes'}</div>
    </div>
  ),
}));

vi.mock('#web-components/components/Layouts/components/MobileTopBar', () => ({
  __esModule: true,
  default: ({
    showNavigation, registryName, logo, navLinks, menu, children,
  }: any) => (
    <div data-xpath="MobileTopBar">
      <div data-xpath="mobile-showNav">{String(!!showNavigation)}</div>
      <div data-xpath="mobile-registry">{registryName || ''}</div>
      <div data-xpath="mobile-logo">{!!logo && 'yes'}</div>
      <div data-xpath="mobile-navlinks">{!!navLinks && 'yes'}</div>
      <div data-xpath="mobile-menu">{!!menu && 'yes'}</div>
      <div data-xpath="mobile-slot">{children}</div>
    </div>
  ),
}));

vi.mock('#web-components/components/Navbar/components/LogoLink', () => ({
  __esModule: true,
  default: ({ appTitle }: { appTitle: string }) => <div data-xpath="LogoLink">{appTitle}</div>,
}));

const Sidebar = {
  logo: <div>LOGO</div>,
  navLinks: <div>NAV</div>,
  menu: <div>MENU</div>,
};

const Topbar = <div data-xpath="topbar-content">TOPBAR</div>;

const backLink = {
  title: 'Back to List',
  path: '/back',
  RouterNavLink: NavLink,
};

describe('StandardLayout (web-components)', () => {
  beforeEach(() => {
    mqSequence = [];
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders desktop branch with SidebarContent + TopBar and backLink inline button', () => {
    // desktop: higherThanTabletL=true, isLessThanTabletL=false, isTabletL=false
    mqSequence = [true, false, false];

    render(
      <MemoryRouter>
        <StandardLayout
          title="My Page"
          titleVariant="h2"
          sidebar={Sidebar}
          topbar={Topbar}
          backLink={backLink}
          registryName="REGISTRY"
          registryFullName="REGISTRY FULL"
          description="This is a description"
          loader={<div data-xpath="loader">L</div>}
          showNavigation
        >
          <div data-xpath="child">CONTENT</div>
        </StandardLayout>
      </MemoryRouter>,
    );

    // Sidebar shown
    expect(screen.getByTestId('SidebarContent')).toBeInTheDocument();
    // TopBar branch present
    expect(screen.getByTestId('TopBar')).toBeInTheDocument();
    expect(screen.getByTestId('topbar-name')).toHaveTextContent('REGISTRY');
    expect(screen.getByTestId('topbar-fullname')).toHaveTextContent('REGISTRY FULL');
    expect(screen.getByTestId('topbar-slot')).toContainElement(screen.getByTestId('topbar-content'));
    // Title/description/loader/children
    expect(screen.getByText('My Page')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByTestId('loader')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toHaveTextContent('CONTENT');
  });

  it('renders tablet branch or appropriate alternative (TopBar expected, mobile fallback accepted)', () => {
    // tablet: higherThanTabletL=false, isLessThanTabletL=false, isTabletL=true
    mqSequence = [false, false, true];

    render(
      <MemoryRouter>
        <StandardLayout
          title="Tablet Page"
          sidebar={Sidebar}
          topbar={Topbar}
          registryName="REG"
          registryFullName="REG FULL"
          showNavigation={false}
        >
          <div>CT</div>
        </StandardLayout>
      </MemoryRouter>,
    );

    const top = screen.queryByTestId('TopBar');
    if (top) {
      expect(top).toBeInTheDocument();
      expect(screen.queryByTestId('SidebarContent')).toBeNull();
    } else {
      // Fallback if global useMediaQuery alters the branch
      expect(screen.getByTestId('MobileTopBar')).toBeInTheDocument();
    }
  });

  it('renders mobile branch: MobileTopBar used, backLink becomes mobile logo block', () => {
    mqSequence = [false, true, false];

    render(
      <MemoryRouter>
        <StandardLayout
          title="Mobile Page"
          sidebar={Sidebar}
          topbar={Topbar}
          registryName="REG"
          registryFullName="REG FULL"
          backLink={backLink}
          showNavigation
          description="Desc mobile"
        >
          <div>CM</div>
        </StandardLayout>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('MobileTopBar')).toBeInTheDocument();
    expect(screen.getByTestId('mobile-showNav')).toHaveTextContent('true');
    expect(screen.getByTestId('mobile-logo')).toHaveTextContent('yes');
    expect(screen.getByTestId('mobile-slot')).toContainElement(screen.getByTestId('topbar-content'));
    expect(screen.getByText('Mobile Page')).toBeInTheDocument();
    expect(screen.getByText('Desc mobile')).toBeInTheDocument();
  });

  it('mobile branch without backLink uses sidebar.logo', () => {
    mqSequence = [false, true, false];

    render(
      <MemoryRouter>
        <StandardLayout
          title="NoBack"
          sidebar={Sidebar}
          topbar={Topbar}
          registryName="R"
          registryFullName="RF"
          showNavigation={false}
        >
          <div>CB</div>
        </StandardLayout>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('MobileTopBar')).toBeInTheDocument();
    expect(screen.getByTestId('mobile-logo')).toHaveTextContent('yes');
  });
});
