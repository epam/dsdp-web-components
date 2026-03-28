import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import MenuEmptyListPlaceholder from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      title: 'title',
      message: 'message',
      description: 'description',
    }),
  };
});

vi.mock('#web-components/components/Grid', () => ({
  __esModule: true,
  default: ({
    container, item, xs, tabletL, children,
  }: any) => (
    <div
      data-xpath="grid"
      data-container={String(!!container)}
      data-item={String(!!item)}
      data-xs={xs ?? ''}
      data-tabletL={tabletL ?? ''}
    >
      {children}
    </div>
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

vi.mock('#web-components/components/Icons/FolderIcon', () => ({
  __esModule: true,
  default: ({ variant }: any) => <i data-xpath="foldericon" data-variant={variant} />,
}));

describe('MenuEmptyListPlaceholder', () => {
  it('renders grid structure, folder icon, and caption/description with proper variants and classes', () => {
    render(<MenuEmptyListPlaceholder message="No items" description="Please add something" />);

    const grids = screen.getAllByTestId('grid');
    expect(grids[0]).toHaveAttribute('data-container', 'true');
    expect(grids[1]).toHaveAttribute('data-item', 'true');
    expect(grids[1]).toHaveAttribute('data-xs', '12');
    expect(grids[1]).toHaveAttribute('data-tabletL', '8');

    const typos = screen.getAllByTestId('typography');
    expect(typos[0]).toHaveAttribute('data-variant', 'h1');
    expect(typos[0]).toHaveClass('title');
    expect(screen.getByTestId('foldericon')).toHaveAttribute('data-variant', 'h1');

    expect(typos[1]).toHaveAttribute('data-variant', 'h4');
    expect(typos[1]).toHaveClass('message');
    expect(typos[1]).toHaveTextContent('No items');

    expect(typos[2]).toHaveAttribute('data-variant', 'textRegular');
    expect(typos[2]).toHaveClass('description');
    expect(typos[2]).toHaveTextContent('Please add something');
  });

  it('renders with empty description', () => {
    // extra case: description can be empty but element still rendered
    render(<MenuEmptyListPlaceholder message="Empty desc" description="" />);
    const typos = screen.getAllByTestId('typography');
    expect(typos[1]).toHaveTextContent('Empty desc');
    expect(typos[2]).toHaveTextContent('');
  });
});
