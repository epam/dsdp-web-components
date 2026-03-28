import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import EntityTable from '../index';

const hoisted = vi.hoisted(() => ({
  store: { props: undefined as any },
}));

vi.mock('#web-components/components/Table', () => ({
  __esModule: true,
  default: (props: any) => {
    hoisted.store.props = props;
    return (
      <div
        data-xpath="mdtu"
        data-cols={(props.columnDefinitions || []).length}
        data-rows={(props.list || []).length}
        data-empty={props.emptyPlaceholder ?? ''}
        data-hideheader={String(props.header?.hide)}
        data-hidepag={String(props.pagination?.hidePaginationControls)}
        data-showall={String(props.showAllRows)}
        data-hideplaceholder={String(props.hideEmptyPlaceholder)}
      />
    );
  },
}));

describe('EntityTable', () => {
  it('forwards core props and sets defaults: header.hide=true, hidePaginationControls=true, showAllRows=true', () => {
    const cols = [{ property: 'name', title: 'Name' }, { property: 'age', title: 'Age' }] as any;
    const rows = [{ id: '1', name: 'A', age: 1 }] as any;

    render(
      <EntityTable
        columnDefinitions={cols}
        list={rows}
        hideHeader
        hideEmptyPlaceholder
      />,
    );

    const p = hoisted.store.props;
    expect(typeof p.onOrderChange).toBe('function');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-cols', '2');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-rows', '1');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-empty', '');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-hideheader', 'true');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-hidepag', 'true');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement)).toHaveAttribute('data-showall', 'true');
    expect((document.querySelector('[data-xpath="mdtu"]') as HTMLElement))
      .toHaveAttribute('data-hideplaceholder', 'true');
  });

  it('uses provided emptyPlaceholder and hideHeader=false', () => {
    // extra case: explicit emptyPlaceholder and hideHeader=false
    render(
      <EntityTable
        columnDefinitions={[]}
        list={[]}
        emptyPlaceholder="No data"
        hideHeader={false}
        hideEmptyPlaceholder={false}
      />,
    );

    const node = document.querySelector('[data-xpath="mdtu"]') as HTMLElement;
    expect(node).toHaveAttribute('data-empty', 'No data');
    expect(node).toHaveAttribute('data-hideheader', 'false');
    expect(node).toHaveAttribute('data-hideplaceholder', 'false');
  });
});
