import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, within } from '#shared/utils/testUtils';
import MobileCards from '../MobileCards';

const store = vi.hoisted(() => ({
  toolbarProps: {} as any,
}));

vi.mock('#web-components/components/Table/Cells/TextCell', () => {
  function TextCell() {
    return <span data-xpath="text-cell" />;
  }
  // mark mock so we can detect defaulting in prepared columnDefinitions
  TextCell.__isTextCell = true;
  return { __esModule: true, default: TextCell };
});

vi.mock('../components/MobileCard', () => ({
  __esModule: true,
  default: ({ item, columnDefinitions, className }: any) => (
    <div
      data-xpath="mobile-card"
      data-item-id={item.id || item.editGridItemId}
      data-class={className || ''}
    >
      {columnDefinitions.map((cd: any) => (
        <span
          key={cd.property}
          data-xpath="col"
          data-prop={cd.property}
          data-component={cd.Component?.__isTextCell ? 'text' : 'custom'}
        />
      ))}
    </div>
  ),
}));

vi.mock('../components/Toolbar', () => ({
  __esModule: true,
  default: (props: any) => {
    store.toolbarProps = props;
    const { placeholder, hasSearch, itemsSort } = props;
    return (
      <div
        data-xpath="toolbar"
        data-placeholder={placeholder || ''}
        data-has-search={String(!!hasSearch)}
        data-items-count={String(itemsSort?.length || 0)}
      />
    );
  },
}));

vi.mock('#web-components/types/table', () => ({
  __esModule: true,
  Order: { asc: 'asc', desc: 'desc' },
}));

describe('MobileCards', () => {
  it('renders empty state and prepares itemsSort for sortable columns only', () => {
    const columnDefinitions = [
      { property: 'name', title: 'Name' },
      { property: 'age', title: 'Age', sortable: false },
    ] as any[];

    render(
      <MobileCards
        list={[]}
        columnDefinitions={columnDefinitions}
        emptyPlaceholder={<div>Empty</div>}
        onRequestSort={vi.fn()}
        emptyPlaceholderIcon={null as any}
      />,
    );

    expect(screen.getByText('Empty')).toBeInTheDocument();
    expect(screen.queryAllByTestId('mobile-card')).toHaveLength(0);

    const toolbar = screen.getByTestId('toolbar');
    expect(toolbar).toHaveAttribute('data-items-count', '2');
    const itemsSort = store.toolbarProps.itemsSort as Array<any>;
    expect(itemsSort).toHaveLength(2);
    expect(itemsSort.map((i) => i.key)).toEqual(['name', 'name']);
    expect(itemsSort.map((i) => i.title)).toEqual(['Name ↓', 'Name ↑']);
    expect(itemsSort.map((i) => i.direction).sort((a, b) => a.localeCompare(b))).toEqual(['asc', 'desc']);
  });

  it('renders cards, defaults Component to TextCell, keeps custom Component, and applies getCardClass', () => {
    function CustomComp() {
      return <span data-xpath="custom-cell" />;
    }
    const columnDefinitions = [
      { property: 'fieldA', title: 'Field A' }, // should default to TextCell
      { property: 'fieldB', title: 'Field B', Component: CustomComp }, // should remain custom
    ] as any[];

    const list = [
      { id: '1', fieldA: 'A', fieldB: 'B' },
      { editGridItemId: 'e2', fieldA: 'AA', fieldB: 'BB' },
    ] as any[];

    const getCardClass = (item: any) => (item.id ? `card-${item.id}` : `eg-${item.editGridItemId}`);

    render(
      <MobileCards
        list={list}
        columnDefinitions={columnDefinitions}
        getCardClass={getCardClass}
        emptyPlaceholder={<div>empty</div>}
        onRequestSort={vi.fn()}
        onSearch={vi.fn()}
        placeholder="Search..."
        hasSearch
        emptyPlaceholderIcon={null as any}
      />,
    );

    const cards = screen.getAllByTestId('mobile-card');
    expect(cards).toHaveLength(2);
    expect(cards[0]).toHaveAttribute('data-item-id', '1');
    expect(cards[0]).toHaveAttribute('data-class', 'card-1');
    expect(cards[1]).toHaveAttribute('data-item-id', 'e2');
    expect(cards[1]).toHaveAttribute('data-class', 'eg-e2');

    const colsFirst = within(cards[0]).getAllByTestId('col');
    expect(colsFirst).toHaveLength(2);
    const aCol = colsFirst.find((n) => n.getAttribute('data-prop') === 'fieldA')!;
    const bCol = colsFirst.find((n) => n.getAttribute('data-prop') === 'fieldB')!;
    expect(aCol).toHaveAttribute('data-component', 'text');
    expect(bCol).toHaveAttribute('data-component', 'custom');

    const toolbar = screen.getByTestId('toolbar');
    expect(toolbar).toHaveAttribute('data-placeholder', 'Search...');
    expect(toolbar).toHaveAttribute('data-has-search', 'true');
  });

  // Extra case: no columns provided -> itemsSort is empty
  it('provides empty itemsSort when there are no column definitions', () => {
    render(
      <MobileCards
        list={[{ id: '1' } as any]}
        columnDefinitions={[]}
        emptyPlaceholder={<div>empty</div>}
        onRequestSort={vi.fn()}
        emptyPlaceholderIcon={null as any}
      />,
    );
    expect(screen.getByTestId('toolbar')).toHaveAttribute('data-items-count', '0');
  });
});
