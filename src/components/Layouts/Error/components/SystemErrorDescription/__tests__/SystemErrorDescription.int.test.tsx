import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import SystemErrorDescription from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    Box: ({ className, children, ...rest }: any) => (
      <div
        data-xpath={String(className || '').includes('box-class') ? 'box-item' : 'box-container'}
        data-class={className || ''}
        {...rest}
      >
        {children}
      </div>
    ),
    makeStyles: () => () => ({
      root: 'root-class',
      box: 'box-class',
      name: 'name-class',
      value: 'value-class',
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('SystemErrorDescription', () => {
  it('renders container with combined classes and lists all fields with proper styles', () => {
    render(
      <SystemErrorDescription
        className="custom"
        fields={[
          { name: 'Trace ID', value: 'abc123' },
          { name: 'User', value: 'john' },
        ]}
      />,
    );

    const container = screen.getByTestId('box-container');
    const containerClass = container.getAttribute('data-class') || '';
    expect(containerClass).toContain('custom');
    expect(containerClass).toContain('root-class');

    const items = screen.getAllByTestId('box-item');
    expect(items).toHaveLength(2);

    expect(screen.getByText('Trace ID')).toHaveClass('name-class');
    expect(screen.getByText('abc123')).toHaveClass('value-class');
    expect(screen.getByText('User')).toHaveClass('name-class');
    expect(screen.getByText('john')).toHaveClass('value-class');

    const typographies = screen.getAllByTestId('typography');
    typographies.forEach((node) => {
      expect(node).toHaveAttribute('data-variant', 'textSmallCompact');
    });
  });

  it('renders only the container when fields are empty', () => {
    // extra case: no fields -> no item boxes
    render(<SystemErrorDescription className="wrap" fields={[]} />);
    expect(screen.getByTestId('box-container')).toBeInTheDocument();
    expect(screen.queryAllByTestId('box-item')).toHaveLength(0);
  });
});
