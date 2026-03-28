import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import Switch from '../index';

vi.mock('@material-ui/core/Switch', () => ({
  __esModule: true,
  default: ({ checked, onChange, name }: any) => (
    <input
      data-xpath="switch"
      type="checkbox"
      checked={!!checked}
      name={name}
      onChange={() => onChange?.({ target: { checked: !checked } })}
    />
  ),
}));

describe('Switch (web-components)', () => {
  it('renders with checked bound to value and passes name attribute', () => {
    render(<Switch value onChange={vi.fn()} name="notify" />);
    const sw = screen.getByTestId<HTMLInputElement>('switch');
    expect(sw.checked).toBe(true);
    expect(sw.name).toBe('notify');
  });

  it('fires onChange with boolean when toggled from false to true', () => {
    const onChange = vi.fn();
    const { rerender } = render(<Switch value={false} onChange={onChange} name="s" />);
    const sw = screen.getByTestId<HTMLInputElement>('switch');

    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);

    // reflect new state with rerender
    rerender(<Switch value onChange={onChange} name="s" />);
    expect(screen.getByTestId<HTMLInputElement>('switch').checked).toBe(true);
  });

  it('fires onChange with boolean when toggled from true to false', () => {
    // extra case: toggling off calls onChange(false)
    const onChange = vi.fn();
    render(<Switch value onChange={onChange} name="x" />);
    const sw = screen.getByTestId<HTMLInputElement>('switch');

    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(false);
  });
});
