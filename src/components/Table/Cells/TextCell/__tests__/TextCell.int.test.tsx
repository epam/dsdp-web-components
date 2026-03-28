import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { textFormatter } from '#web-components/components/Table/utils/formatters';
import { render, screen } from '#shared/utils/testUtils';

import TextCell from '../index';

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, children }: any) => (
    <span data-xpath="typography" data-variant={variant}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/Table/utils/formatters', () => ({
  __esModule: true,
  textFormatter: vi.fn((item: any, property: string) => `DF:${item[property]}`),
}));

describe('TextCell', () => {
  const item = { id: '1', name: 'Alice' } as any;
  const property = 'name';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders Typography with default formatter output and variant textBig', () => {
    render(
      <TextCell
        item={item}
        columnDefinition={{ property }}
      />,
    );
    expect(screen.getByTestId('typography')).toHaveAttribute('data-variant', 'textBig');
    expect(screen.getByTestId('typography')).toHaveTextContent('DF:Alice');
    expect(textFormatter).toHaveBeenCalledWith(item, property);
  });

  it('uses custom formatter from columnDefinition instead of default', () => {
    const custom = vi.fn((obj: any, prop: string) => `CF:${obj[prop]}`);

    render(<TextCell item={item} columnDefinition={{ property, title: 'Name', formatter: custom }} />);

    expect(screen.getByTestId('typography')).toHaveTextContent('CF:Alice');
    expect(custom).toHaveBeenCalledWith(item, property);
    expect(textFormatter).not.toHaveBeenCalled();
  });

  it('passes property name to formatter and renders the returned node', () => {
    // extra case: formatter can return a React node
    const nodeFormatter = vi.fn(() => <strong data-xpath="node">NODE</strong>);

    render(
      <TextCell
        item={item}
        columnDefinition={{ property, formatter: nodeFormatter }}
      />,
    );
    expect(screen.getByTestId('node')).toHaveTextContent('NODE');
    expect(nodeFormatter).toHaveBeenCalledWith(item, property);
  });
});
