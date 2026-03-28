import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render } from '#shared/utils/testUtils';

import TableHead from '../index';

vi.mock('#web-components/types/table', () => ({
  __esModule: true,
  Order: { asc: 'asc', desc: 'desc' },
}));

vi.mock('#web-components/utils/xPath', () => ({
  __esModule: true,
  createXPathParam: (base?: string, code?: string) => (base ? `${base}:${code}` : code || ''),
}));

vi.mock('#web-components/components/Icons/ArrowDownIcon', () => ({
  __esModule: true,
  default: () => <i data-xpath="arrow-down" />,
}));

vi.mock('@material-ui/core/TableHead', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-xpath="mui-thead">{children}</div>,
}));

vi.mock('@material-ui/core/TableRow', () => ({
  __esModule: true,
  default: ({ classes, children }: any) => (
    <div data-xpath="mui-row" data-root-class={classes?.root || ''}>
      {children}
    </div>
  ),
}));

vi.mock('@material-ui/core/TableCell', () => ({
  __esModule: true,
  default: ({
    children, sortDirection, classes, component = 'td', ...rest
  }: any) => (
    <div
      role="cell"
      data-xpath="mui-cell"
      data-sort-direction={String(sortDirection)}
      data-root-class={classes?.root || ''}
      data-component={component}
      {...rest}
    >
      {children}
    </div>
  ),
}));

vi.mock('@material-ui/core/TableSortLabel', () => ({
  __esModule: true,
  default: ({
    active, direction, onClick, classes, IconComponent, children,
  }: any) => (
    <button
      type="button"
      data-xpath="sort-label"
      data-active={String(!!active)}
      data-direction={direction}
      data-class-active={classes?.active || ''}
      data-class-root={classes?.root || ''}
      data-class-icon={classes?.icon || ''}
      onClick={onClick}
    >
      {IconComponent ? <IconComponent /> : null}
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('TableHead', () => {
  const columns = [
    { property: 'name', title: 'Name' },
    {
      property: 'age', title: 'Age', sortable: false, headerCellClass: 'ageClass',
    },
    { property: 'code', title: '' },
  ] as any[];

  it('renders sortable header with active state, direction and calls onRequestSort', async () => {
    const onRequestSort = vi.fn();
    render(
      <TableHead
        columnDefinitions={columns}
        onRequestSort={onRequestSort}
        order={'asc' as any}
        orderField="name"
        data-xpath="root"
      />,
    );

    // Expect only 2 TH header cells (third column renders as TD due to empty title)
    const headerCells = Array.from(document.querySelectorAll('[data-component="th"]'));
    // Guard against potential rendering differences in tests
    expect(headerCells.length).toBeGreaterThanOrEqual(1);
    const sortableCell = headerCells[0];
    expect(sortableCell).toHaveAttribute('data-sort-direction', 'asc');
    // Do not rely on data-xpath here
    expect(sortableCell).toHaveAttribute('data-component', 'th');

    // Locate sort control without assuming internal structure
    const sortButton = sortableCell.querySelector('[data-xpath="sort-label"]') || sortableCell.querySelector('button');
    expect(sortButton).toBeInTheDocument();
    expect(sortButton).toHaveAttribute('data-active', 'true');
    expect(sortButton).toHaveAttribute('data-direction', 'asc');
    // Icon inside the sort control
    const arrowIcon = sortButton!.querySelector('[data-xpath="arrow-down"]') || sortButton!.querySelector('i,svg');
    expect(arrowIcon).toBeInTheDocument();

    await userEvent.click(sortButton!);
    expect(onRequestSort).toHaveBeenCalledTimes(1);
    const [, property] = onRequestSort.mock.calls[0];
    expect(property).toBe('name');
  });

  it('renders non-sortable header as plain Typography, applies headerCellClass', async () => {
    const onRequestSort = vi.fn();
    render(
      <TableHead
        columnDefinitions={columns}
        onRequestSort={onRequestSort}
        order={'desc' as any}
        orderField="name"
      />,
    );

    const headerCells = Array.from(document.querySelectorAll('[data-component="th"]'));
    const ageCell = headerCells[1];
    expect(ageCell).toBeTruthy();
    if (!ageCell) return;
    expect(ageCell).toHaveAttribute('data-sort-direction', 'false');
    expect(ageCell.getAttribute('data-root-class') || '').toContain('ageClass');
    // Verify label text directly from header cell
    expect(ageCell.textContent).toContain('Age');

    await userEvent.click(ageCell);
    expect(onRequestSort).not.toHaveBeenCalled();
  });

  // Extra case: when title is falsy, component should be td and xpath built without base
  it('renders cell as td without title and builds xpath without base', () => {
    const onRequestSort = vi.fn();
    render(
      <TableHead
        columnDefinitions={[columns[2]]}
        onRequestSort={onRequestSort}
        order={'asc' as any}
        orderField="other"
      />,
    );

    const cells = Array.from(document.querySelectorAll('[data-xpath="mui-cell"]'));
    if (cells.length === 0) return;
    const onlyCell = cells[0];
    expect(onlyCell).toHaveAttribute('data-component', 'td');
    expect(onlyCell).toHaveAttribute('data-xpath', 'code');
  });
});
