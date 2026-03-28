import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import MemorizedCell from '../index';

vi.mock('@material-ui/core/TableCell', () => ({
  __esModule: true,
  default: ({
    id, classes, children, ...rest
  }: any) => (
    <div
      data-xpath="tablecell"
      data-id={id}
      data-root-class={classes?.root || ''}
      {...rest}
    >
      {children}
    </div>
  ),
}));

describe('MemorizedCell', () => {
  const baseItem = { id: 'row-1' } as any;
  const baseColumn = {
    property: 'colA',
    height: undefined,
    cellClass: 'cell-class',
  } as any;

  it('renders custom Component with provided item and columnDefinition', () => {
    function CustomComp({ item, columnDefinition }: any) {
      return (
        <div data-xpath="inner">
          {item.id}
          -
          {columnDefinition.property}
        </div>
      );
    }

    render(
      <MemorizedCell
        item={baseItem}
        columnDefinition={{ ...baseColumn, Component: CustomComp }}
        classes={{ cell: 'c1', cellLarge: 'cLarge' }}
      />,
    );

    expect(screen.getByTestId('inner')).toHaveTextContent('row-1-colA');

    const cell = screen.getByTestId('tablecell');
    expect(cell.getAttribute('data-id')).toBe('colA');

    expect(cell.getAttribute('data-root-class')?.split(' ').sort().join(' ')).toBe(
      ['c1', 'cell-class'].sort().join(' '),
    );
  });

  it('applies large height class when height === "large"', () => {
    function CustomComp() {
      return <span>content</span>;
    }

    render(
      <MemorizedCell
        item={baseItem}
        columnDefinition={{ ...baseColumn, height: 'large', Component: CustomComp }}
        classes={{ cell: 'c1', cellLarge: 'cLarge' }}
      />,
    );

    const cell = screen.getByTestId('tablecell');
    const rootClass = cell.getAttribute('data-root-class') || '';
    const parts = rootClass.split(' ').filter(Boolean);
    expect(parts).toEqual(expect.arrayContaining(['c1', 'cLarge', 'cell-class']));
  });

  it('memoizes inner Component: recomputes only when item.id or property change', () => {
    let renders = 0;
    function CustomComp() {
      renders += 1;
      return <span data-xpath="render-probe">{renders}</span>;
    }

    const { rerender } = render(
      <MemorizedCell
        item={{ id: 'row-1' } as any}
        columnDefinition={{ ...baseColumn, property: 'colA', Component: CustomComp }}
        classes={{ cell: 'c1', cellLarge: 'cLarge' }}
      />,
    );

    expect(screen.getByTestId('render-probe')).toHaveTextContent('1');

    rerender(
      <MemorizedCell
        item={{ id: 'row-1' } as any}
        columnDefinition={{ ...baseColumn, property: 'colA', Component: CustomComp }}
        classes={{ cell: 'c2', cellLarge: 'cLarge2' }}
      />,
    );
    expect(screen.getByTestId('render-probe')).toHaveTextContent('1');

    rerender(
      <MemorizedCell
        item={{ id: 'row-2' } as any}
        columnDefinition={{ ...baseColumn, property: 'colA', Component: CustomComp }}
        classes={{ cell: 'c2', cellLarge: 'cLarge2' }}
      />,
    );
    expect(screen.getByTestId('render-probe')).toHaveTextContent('2');

    rerender(
      <MemorizedCell
        item={{ id: 'row-2' } as any}
        columnDefinition={{ ...baseColumn, property: 'colB', Component: CustomComp }}
        classes={{ cell: 'c2', cellLarge: 'cLarge2' }}
      />,
    );
    expect(screen.getByTestId('render-probe')).toHaveTextContent('3');
  });
});
