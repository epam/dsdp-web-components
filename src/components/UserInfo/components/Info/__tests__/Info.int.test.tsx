import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import Info from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      container: 'container',
      caption: 'caption',
      text: 'text',
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, children, ...rest
  }: any) => (
    <span data-variant={variant} className={className} {...rest}>
      {children}
    </span>
  ),
}));

describe('Info', () => {
  it('renders caption and value with proper variants, classes, and data-xpath props', () => {
    const { container } = render(
      <Info
        caption="Caption"
        value="Value"
        dataXPathConfig={{ caption: 'cap.xpath', text: 'val.xpath' }}
      />,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('container');

    const captionTypography = screen.getByTestId('cap.xpath');
    expect(captionTypography).toHaveAttribute('data-variant', 'accentBigMedium');
    expect(captionTypography).toHaveClass('caption');
    expect(captionTypography).toHaveAttribute('data-xpath', 'cap.xpath');
    expect(captionTypography).toHaveTextContent('Caption');
    const valueTypography = screen.getByTestId('val.xpath');
    expect(valueTypography).toHaveAttribute('data-variant', 'textRegular');
    expect(valueTypography).toHaveClass('text');
    expect(valueTypography).toHaveAttribute('data-xpath', 'val.xpath');
    expect(valueTypography).toHaveTextContent('Value');
  });

  it('renders without dataXPathConfig and omits data-xpath attributes', () => {
    // no dataXPathConfig -> no data-xpath attributes present
    render(<Info caption="Caption" value="Value" />);
    const captionTypography = screen.getByText('Caption');
    const valueTypography = screen.getByText('Value');
    expect(captionTypography).not.toHaveAttribute('data-xpath');
    expect(valueTypography).not.toHaveAttribute('data-xpath');
  });
});
