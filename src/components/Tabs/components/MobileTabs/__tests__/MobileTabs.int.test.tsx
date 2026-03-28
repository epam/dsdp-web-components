import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '#shared/utils/testUtils';
import MobileTabs from '../index';

vi.mock('#web-components/components/Icons/ArrowDropDownIcon', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="arrow" data-class={className || ''} />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children }: any) => <span>{children}</span>,
}));

vi.mock('#web-components/components/BottomSheet', () => ({
  __esModule: true,
  default: ({ open, children }: any) => (
    <div data-xpath="bottom-sheet" data-open={String(!!open)}>
      {open ? children : null}
    </div>
  ),
}));

vi.mock('#web-components/components/MenuList', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-xpath="menu-list">{children}</div>,
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({
    children, disabled, selected, onClick,
  }: any) => (
    <button data-xpath="menu-item" disabled={!!disabled} data-selected={String(!!selected)} onClick={onClick}>
      {children}
    </button>
  ),
}));

function TestPanel({ children }: any) {
  return <>{children}</>;
}

describe('MobileTabs', () => {
  const makeChildren = () => ([
    <TestPanel key="1" title="First" disabled={false} />,
    <TestPanel key="2" title="Second" disabled={false} />,
    <TestPanel key="3" title="Third" disabled />,
  ]) as any;

  it('renders current tab title and toggles sheet open on header click', async () => {
    const onChange = vi.fn();
    render(<MobileTabs activeIndex={1} onChange={onChange}>{makeChildren()}</MobileTabs>);

    expect(screen.getByText('Second')).toBeInTheDocument();
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false');

    const arrow = screen.getByTestId('arrow');
    expect(arrow).toHaveAttribute('data-class', '');

    await userEvent.click(screen.getByText('Second'));
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'true');
    expect(screen.getAllByTestId('menu-item')).toHaveLength(3);
    expect(screen.getAllByTestId('menu-item')[1]).toHaveAttribute('data-selected', 'true');
    expect(screen.getAllByTestId('menu-item')[0]).toHaveAttribute('data-selected', 'false');
    expect(screen.getAllByTestId('menu-item')[2]).toHaveAttribute('data-selected', 'false');
    expect(screen.getByTestId('arrow').getAttribute('data-class') || '').not.toEqual('');
  });

  it('calls onChange with the selected index and closes the sheet', async () => {
    const onChange = vi.fn();
    render(<MobileTabs activeIndex={0} onChange={onChange}>{makeChildren()}</MobileTabs>);

    await userEvent.click(screen.getByText('First'));
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'true');

    await userEvent.click(screen.getAllByTestId('menu-item')[1]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 1);
    await waitFor(() => expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false'));
  });

  it('does not trigger onChange when clicking a disabled item', async () => {
    const onChange = vi.fn();
    render(<MobileTabs activeIndex={0} onChange={onChange}>{makeChildren()}</MobileTabs>);

    await userEvent.click(screen.getByText('First'));
    // Disabled item is the third
    await userEvent.click(screen.getAllByTestId('menu-item')[2]); // disabled native button prevents onClick
    expect(onChange).not.toHaveBeenCalled();
  });
});
