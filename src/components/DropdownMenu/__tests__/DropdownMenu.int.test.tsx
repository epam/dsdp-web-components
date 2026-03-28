import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import DropdownMenu from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      children: 'children',
      arrowUp: 'arrowUp',
      popper: 'popper',
    }),
  };
});

vi.mock('@material-ui/core/Button', () => ({
  __esModule: true,
  default: ({
    onClick, className, children, disableRipple, ref,
  }: any) => (
    <button
      type="button"
      data-xpath="activator"
      data-ripple={String(!!disableRipple)}
      className={className}
      onClick={onClick}
      ref={ref}
    >
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Icons/ArrowDropDownIcon', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="arrow" className={className} />,
}));

vi.mock('#web-components/components/Popper', () => ({
  __esModule: true,
  default: ({
    open, placement, className, children,
  }: any) => (
    <div data-xpath="popper" data-open={String(!!open)} data-placement={placement} className={className}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/MenuList', () => ({
  __esModule: true,
  default: ({ size, children }: any) => (
    <div data-xpath="menulist" data-size={size}>
      {children}
    </div>
  ),
}));

describe('DropdownMenu', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders trigger with wrapper and arrow, toggles Popper open state on click', () => {
    render(
      <DropdownMenu
        triggerElement={<span data-xpath="trigger">TRG</span>}
        xpath="dd.path"
        classes="extra"
      >
        <div data-xpath="content">CT</div>
      </DropdownMenu>,
    );

    const root = screen.getByTestId('activator').parentElement as HTMLElement;
    expect(root).toHaveClass('root');
    expect(root).toHaveAttribute('data-xpath', 'dd.path');

    const activator = screen.getByTestId('activator');
    expect(activator).toHaveClass('extra');
    expect(screen.getByTestId('trigger')).toBeInTheDocument();
    const wrapper = activator.querySelector('.children');
    expect(wrapper).not.toBeNull();

    const arrow = screen.getByTestId('arrow');
    expect(arrow.className).not.toContain('arrowUp');

    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');

    fireEvent.click(activator);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'true');
    expect(screen.getByTestId('arrow').className).toContain('arrowUp');

    fireEvent.click(activator);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');

    const ml = screen.getByTestId('menulist');
    expect(ml).toHaveAttribute('data-size', 'small');
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('passes placement to Popper and uses class popper', () => {
    render(
      <DropdownMenu
        triggerElement={<span>TR</span>}
        placement="top-start"
      >
        <div>body</div>
      </DropdownMenu>,
    );
    const popper = screen.getByTestId('popper');
    expect(popper).toHaveAttribute('data-placement', 'top-start');
    expect(popper).toHaveClass('popper');
  });

  it('hideIcon shows raw triggerElement and no arrow', () => {
    render(
      <DropdownMenu
        triggerElement={<span data-xpath="raw">RAW</span>}
        hideIcon
      >
        <div>body</div>
      </DropdownMenu>,
    );
    const activator = screen.getByTestId('activator');
    expect(activator.querySelector('.children')).toBeNull();
    expect(screen.queryByTestId('arrow')).toBeNull();
    expect(screen.getByTestId('raw')).toBeInTheDocument();
  });

  it('supports custom activatorComponent', () => {
    // a custom activator is used instead of default Button
    function CustomAct({ onClick, className, children }: any) {
      return (
        <button
          data-xpath="custom-activator"
          className={className}
          onClick={onClick}
        >
          {children}
        </button>
      );
    }

    render(
      <DropdownMenu
        triggerElement={<span>TR</span>}
        activatorComponent={CustomAct as any}
      >
        <div>body</div>
      </DropdownMenu>,
    );

    const ca = screen.getByTestId('custom-activator');
    fireEvent.click(ca);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'true');
  });
});
