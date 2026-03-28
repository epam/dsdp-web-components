import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '#shared/utils/testUtils';

import Toolbar from '../index';

vi.mock('@material-ui/icons/Search', () => ({
  __esModule: true,
  default: () => <span>search</span>,
}));
vi.mock('@material-ui/icons/SwapVert', () => ({
  __esModule: true,
  default: () => <span>sort</span>,
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({
    onClick, isActive, className, children,
  }: any) => (
    <button
      type="button"
      data-xpath="icon-button"
      data-active={String(!!isActive)}
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/SearchInput', () => ({
  __esModule: true,
  default: ({ onSearch }: any) => (
    <div data-xpath="search-input">
      <button type="button" data-xpath="search-go" onClick={() => onSearch?.('term')} />
    </div>
  ),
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
  default: ({ onClick, children }: any) => (
    <button type="button" data-xpath="menu-item" onClick={onClick}>
      {children}
    </button>
  ),
}));

describe('Toolbar (MobileCards)', () => {
  const itemsSort = [
    {
      id: '1', key: 'name', title: 'By name', direction: 'asc',
    },
    {
      id: '2', key: 'age', title: 'By age', direction: 'desc',
    },
  ] as any[];

  it('toggles sort drawer, lists items, calls onRequestSort and closes', async () => {
    const onRequestSort = vi.fn();
    const onSearch = vi.fn();

    render(
      <Toolbar
        onRequestSort={onRequestSort}
        itemsSort={itemsSort}
        hasSearch
        placeholder="Search..."
        onSearch={onSearch}
      />,
    );

    const [sortBtn, searchBtn] = screen.getAllByTestId('icon-button');
    expect(sortBtn).toHaveAttribute('data-active', 'false');
    expect(searchBtn).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false');

    await userEvent.click(sortBtn);
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'true');
    const menuItems = screen.getAllByTestId('menu-item');
    expect(menuItems).toHaveLength(2);
    expect(menuItems[0]).toHaveTextContent('By name');
    expect(menuItems[1]).toHaveTextContent('By age');

    await userEvent.click(menuItems[1]);
    expect(onRequestSort).toHaveBeenCalledTimes(1);
    const [, property, direction] = onRequestSort.mock.calls[0];
    expect(property).toBe('age');
    expect(direction).toBe('desc');
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false');

    await userEvent.click(searchBtn);
    expect(searchBtn).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    await userEvent.click(screen.getByTestId('search-go'));
    expect(onSearch).toHaveBeenCalledWith('term');
    await userEvent.click(searchBtn);
    expect(searchBtn).toHaveAttribute('data-active', 'false');
  });

  it('does not render search controls when hasSearch=false', () => {
    const onRequestSort = vi.fn();
    render(
      <Toolbar
        onRequestSort={onRequestSort}
        itemsSort={itemsSort}
        hasSearch={false}
      />,
    );

    const buttons = screen.getAllByTestId('icon-button');
    expect(buttons).toHaveLength(1);
    expect(screen.queryByTestId('search-input')).toBeNull();
  });

  // Extra case: hasSearch true but no placeholder prevents SearchInput rendering
  it('does not render SearchInput without placeholder even if toggled', async () => {
    const onRequestSort = vi.fn();
    const onSearch = vi.fn();
    render(
      <Toolbar
        onRequestSort={onRequestSort}
        itemsSort={itemsSort}
        hasSearch
        onSearch={onSearch}
      />,
    );
    const [, searchBtn] = screen.getAllByTestId('icon-button');
    await userEvent.click(searchBtn);
    expect(screen.queryByTestId('search-input')).toBeNull();
  });
});
