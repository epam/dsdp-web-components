import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import CustomCell from '../CustomCell';

vi.mock('../../FileCell', () => ({
  __esModule: true,
  default: ({ component, item, columnDefinition }: any) => (
    <div
      data-xpath="file-cell"
      data-type={component?.type || ''}
      data-item-id={item?.id || ''}
      data-col-prop={columnDefinition?.property || ''}
    />
  ),
}));

vi.mock('#web-components/components/Table/Cells/TextCell', () => ({
  __esModule: true,
  default: ({ item, columnDefinition }: any) => (
    <div
      data-xpath="text-cell"
      data-item-id={item?.id || ''}
      data-col-prop={columnDefinition?.property || ''}
    />
  ),
}));

vi.mock('#web-components/components/Form/types', () => ({
  __esModule: true,
  FormioComponentName: {
    file: 'file',
    fileLatest: 'fileLatest',
    fileLegacy: 'fileLegacy',
    dataImport: 'dataImport',
  },
}));

describe('CustomCell', () => {
  const item = { id: 'row1' } as any;
  const columnDefinition = { property: 'colA' } as any;

  ['file', 'fileLatest', 'fileLegacy', 'dataImport'].forEach((type) => {
    it(`renders FileCell for component type "${type}"`, () => {
      render(
        <CustomCell
          component={{ type } as any}
          item={item}
          columnDefinition={columnDefinition}
        />,
      );
      const node = screen.getByTestId('file-cell');
      expect(node).toHaveAttribute('data-type', type);
      expect(node).toHaveAttribute('data-item-id', 'row1');
      expect(node).toHaveAttribute('data-col-prop', 'colA');
      expect(screen.queryByTestId('text-cell')).toBeNull();
    });
  });

  // Extra case: falls back to TextCell for unknown component type
  it('renders TextCell when component type is not mapped', () => {
    render(
      <CustomCell
        component={{ type: 'text' } as any}
        item={item}
        columnDefinition={columnDefinition}
      />,
    );
    const node = screen.getByTestId('text-cell');
    expect(node).toHaveAttribute('data-item-id', 'row1');
    expect(node).toHaveAttribute('data-col-prop', 'colA');
    expect(screen.queryByTestId('file-cell')).toBeNull();
  });
});
