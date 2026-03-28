import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import EntityInfo from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      name: 'name',
    }),
    Box: ({ children, ...rest }: any) => (
      <div data-xpath="box" {...rest}>
        {children}
      </div>
    ),
    Grid: ({
      container, item, xs, tabletL, children, ...rest
    }: any) => (
      <div
        data-xpath="grid"
        data-container={String(!!container)}
        data-item={String(!!item)}
        data-xs={xs ?? ''}
        data-tabletL={tabletL ?? ''}
        {...rest}
      >
        {children}
      </div>
    ),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, component, children, ...rest
  }: any) => (
    <span
      data-xpath="typography"
      data-variant={variant}
      data-component={component || ''}
      className={className}
      {...rest}
    >
      {children}
    </span>
  ),
}));

describe('EntityInfo', () => {
  it('renders title with correct variant/component and lists provided data items', () => {
    const data = [
      { label: 'Name', value: 'Alice', dataXpath: { caption: 'dx.cap1', text: 'dx.txt1' } },
      { label: 'ID', value: '42', dataXpath: { caption: 'dx.cap2', text: 'dx.txt2' } },
    ];
    const { container } = render(<EntityInfo title="Person" data={data} />);

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('root');

    const typos = screen.getAllByTestId('typography');

    expect(typos[0]).toHaveAttribute('data-variant', 'h4');
    expect(typos[0]).toHaveAttribute('data-component', 'h3');
    expect(typos[0]).toHaveClass('name');
    expect(typos[0]).toHaveTextContent('Person');

    const grids = screen.getAllByTestId('grid');
    expect(grids[0]).toHaveAttribute('data-container', 'true');

    expect(screen.getByText('Name')).toHaveAttribute('data-xpath', 'dx.cap1');
    expect(screen.getByText('Alice')).toHaveAttribute('data-xpath', 'dx.txt1');
    expect(screen.getByText('ID')).toHaveAttribute('data-xpath', 'dx.cap2');
    expect(screen.getByText('42')).toHaveAttribute('data-xpath', 'dx.txt2');
  });

  it('renders with empty data array and only shows the title', () => {
    // extra case: no data items still renders container and title
    const { container } = render(<EntityInfo title="Only Title" data={[]} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('root');
    expect(screen.getByText('Only Title')).toBeInTheDocument();
    // Only one typography for the title expected, rest come from Info items which are absent
    const typos = screen.getAllByTestId('typography');
    expect(typos.length).toBe(1);
  });
});
