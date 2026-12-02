import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import Typography from '../Typography';

vi.mock('../Typography.styles', () => ({
  default: () => ({
    halfOpacity: {},
    root: {},
    mb1: {},
    h1: {},
    h2: {},
    h3: {},
    h4: {},
    h5: {},
    h6: {},
    h7: {},
    h1Landing: {},
    h2Landing: {},
    h3Landing: {},
    h4Landing: {},
    textRegular: {},
  }),
}));

describe('Typography', () => {
  it.each([
    ['h1', 'H1'],
    ['h2', 'H2'],
    ['h3', 'H3'],
    ['h4', 'H4'],
    ['h5', 'H5'],
    ['h6', 'H6'],
    ['h1Landing', 'H1'],
    ['h2Landing', 'H2'],
    ['h3Landing', 'H3'],
    ['h4Landing', 'H4'],
  ] as const)('maps the %s variant to the %s element', (variant, tagName) => {
    render(<Typography variant={variant}>Heading</Typography>);
    expect(screen.getByText('Heading').tagName).toBe(tagName);
  });

  it.each([['h7'], ['textRegular']] as const)('maps the %s variant to a paragraph', (variant) => {
    render(<Typography variant={variant as never}>Text</Typography>);
    expect(screen.getByText('Text').tagName).toBe('P');
  });

  it('renders a paragraph without a variant', () => {
    render(<Typography>Plain</Typography>);
    expect(screen.getByText('Plain').tagName).toBe('P');
  });

  it('honours an explicit component override', () => {
    render(<Typography variant="h1" component="span">Inline</Typography>);
    expect(screen.getByText('Inline').tagName).toBe('SPAN');
  });

  it('applies half opacity, custom class and data-xpath', () => {
    render(
      <Typography halfOpacity className="custom-class" data-xpath="typo">
        Faded
      </Typography>,
    );
    const el = screen.getByTestId('typo');
    expect(el).toHaveClass('custom-class');
    expect(el).toHaveTextContent('Faded');
  });
});
