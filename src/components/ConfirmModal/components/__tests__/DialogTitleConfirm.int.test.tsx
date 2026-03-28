import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import DialogTitleConfirm from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    Box: ({ children, ...rest }: any) => (
      <div data-xpath="box" {...rest}>
        {children}
      </div>
    ),
    makeStyles: () => () => ({ dialogTitle: 'dialogTitle', titleText: 'titleText' }),
  };
});

vi.mock('#web-components/components/Icons/PointUpIcon/PointUpIcon', () => ({
  __esModule: true,
  default: ({ size }: any) => <svg data-xpath="pointup" data-size={String(size)} />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('DialogTitleConfirm', () => {
  it('renders default icon, wraps with Box, and shows title in Typography h2', () => {
    render(<DialogTitleConfirm title="Delete item?" />);
    const box = screen.getByTestId('box');
    expect(box).toHaveClass('dialogTitle');
    expect(screen.getByTestId('pointup')).toHaveAttribute('data-size', '60');
    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'h2');
    expect(typo).toHaveClass('titleText');
    expect(typo).toHaveTextContent('Delete item?');
  });

  it('uses custom icon when provided', () => {
    // extra case: custom icon replaces default icon
    const icon = <i data-xpath="custom-icon" />;
    render(<DialogTitleConfirm title="With icon" icon={icon} />);
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('pointup')).toBeNull();
  });
});
