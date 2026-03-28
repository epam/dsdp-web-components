import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import PropertyValueItem from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      property: 'property',
      value: 'value',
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

describe('PropertyValueItem', () => {
  it('renders property/value with correct variants and classes, applies wrapper className', () => {
    const { container } = render(
      <PropertyValueItem property="Property Text" value="Value Text" className="wrapper" />,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('wrapper');

    const typos = screen.getAllByTestId('typography');
    expect(typos[0]).toHaveAttribute('data-variant', 'textTiny');
    expect(typos[0]).toHaveClass('property');
    expect(typos[0]).toHaveTextContent('Property Text');

    expect(typos[1]).toHaveAttribute('data-variant', 'textRegular');
    expect(typos[1]).toHaveClass('value');
    expect(typos[1]).toHaveTextContent('Value Text');
  });

  it('supports React node as value', () => {
    // extra case: value can be a React node
    render(
      <PropertyValueItem
        property="P"
        value={<strong data-xpath="node">Node Value</strong>}
      />,
    );
    expect(screen.getByText('P')).toBeInTheDocument();
    expect(screen.getByTestId('node')).toHaveTextContent('Node Value');
  });
});
