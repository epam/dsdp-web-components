import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import ButtonCell from '../index';

// important: mock first
vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: (props: any) => {
    const { children, ...rest } = props;
    return (
      <button type="button" data-xpath="buttoncell-btn" {...rest}>
        {children}
      </button>
    );
  },
}));

describe('ButtonCell', () => {
  const item = { id: '1' } as any;
  const columnDefinition = { key: 'action' } as any;
  const setup = ({
    title = 'Click me',
    isDisabled = (): boolean => false,
    onClick = vi.fn(),
    customItem = item,
    customColumn = columnDefinition,
  } = {}) => {
    render(
      <ButtonCell
        item={customItem}
        columnDefinition={customColumn}
        title={title}
        isDisabled={isDisabled}
        onClick={onClick}
      />,
    );
    return { onClick };
  };

  it('renders provided title', () => {
    const title = 'Run';
    setup({ title });
    expect(screen.getByRole('button', { name: title })).toBeInTheDocument();
  });

  it('disables the button when isDisabled returns true', () => {
    setup({ isDisabled: () => true, title: 'Disabled' });
    const btn = screen.getByTestId('buttoncell-btn');
    expect(btn).toBeDisabled();
  });

  it('enables the button when isDisabled returns false', () => {
    setup({ isDisabled: () => false, title: 'Enabled' });
    const btn = screen.getByTestId('buttoncell-btn');
    expect(btn).not.toBeDisabled();
  });

  it('calls onClick with item and columnDefinition when clicked and enabled', () => {
    const onClick = vi.fn();
    setup({ onClick, isDisabled: () => false });
    const btn = screen.getByTestId('buttoncell-btn');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(item, columnDefinition);
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    setup({ onClick, isDisabled: () => true });
    const btn = screen.getByTestId('buttoncell-btn');

    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });
});
