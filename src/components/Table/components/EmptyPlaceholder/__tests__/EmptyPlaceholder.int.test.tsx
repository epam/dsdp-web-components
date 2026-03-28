import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, within } from '#shared/utils/testUtils';

import EmptyPlaceholder from '../index';

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, component, className, children,
  }: any) => (
    <span data-xpath="typography" data-variant={variant} data-component={component} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/Icons', () => ({
  __esModule: true,
  FolderIcon: () => <svg data-xpath="folder-icon" />,
}));

describe('EmptyPlaceholder', () => {
  it('renders default FolderIcon and placeholder text', () => {
    render(<EmptyPlaceholder
      emptyPlaceholder="No data"
      emptyPlaceholderIcon={undefined as any}
      emptyPlaceholderInline={false as any}
    />);

    const imgWrapper = screen.getByRole('img', { name: 'ok' });
    expect(within(imgWrapper).getByTestId('folder-icon')).toBeInTheDocument();
    expect(screen.getByText('No data')).toBeInTheDocument();
  });

  it('renders custom icon instead of default', () => {
    render(
      <EmptyPlaceholder
        emptyPlaceholder="Nothing here"
        emptyPlaceholderIcon={<i data-xpath="custom-icon" />}
        emptyPlaceholderInline={false as any}
      />,
    );

    const imgWrapper = screen.getByRole('img', { name: 'ok' });
    expect(within(imgWrapper).getByTestId('custom-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('folder-icon')).toBeNull();
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('renders React node as placeholder content', () => {
    render(<EmptyPlaceholder
      emptyPlaceholder={<strong data-xpath="node">Empty</strong>}
      emptyPlaceholderIcon={undefined as any}
      emptyPlaceholderInline={false as any}
    />);
    expect(screen.getByTestId('node')).toBeInTheDocument();
  });
});
