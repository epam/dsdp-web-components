import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, fireEvent } from '#shared/utils/testUtils';
import FullFiledSwitch from '../FullFiledSwitch';

vi.mock('../FullFiledSwitch.styles', () => ({
  default: () => ({
    root: {}, focusVisible: {}, switchBase: {}, thumb: {}, track: {}, checked: {},
  }),
}));

describe('FullFiledSwitch', () => {
  it('reflects the value prop on the underlying input', () => {
    const { container } = render(<FullFiledSwitch value onChange={vi.fn()} />);
    const input = container.querySelector('input') as HTMLInputElement;
    expect(input.checked).toBe(true);
  });

  it('calls onChange with the new checked state', () => {
    const onChange = vi.fn();
    const { container } = render(<FullFiledSwitch value={false} onChange={onChange} />);
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.click(input);

    expect(onChange).toHaveBeenCalledWith(true);
  });
});
