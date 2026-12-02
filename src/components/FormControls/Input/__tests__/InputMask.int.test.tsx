import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import InputMask from '../InputMask';

const store = vi.hoisted(() => ({ props: {} as any }));

vi.mock('react-input-mask', () => ({
  __esModule: true,
  default: (props: any) => {
    store.props = props;
    return <input data-xpath="imask" placeholder={props.placeholder} onChange={props.onChange} />;
  },
}));

vi.mock('#web-components/components/Form/inputConstants', () => ({
  __esModule: true,
  DEFAULT_INPUT_MASK_PLACEHOLDER_CHAR: '_',
  MASK_REGEXP_CHARS: /[9aA]/g,
}));

describe('InputMask', () => {
  it('generates placeholder for string mask, forwards mask and clears value when equals placeholder', () => {
    const onChange = vi.fn();
    render(
      <InputMask
        inputMask="99/99"
        onChange={onChange}
      />,
    );

    const input = screen.getByTestId<HTMLInputElement>('imask');
    expect(input.placeholder).toBe('__/__');
    expect(store.props.mask).toBe('99/99');
    expect(store.props.maskChar).toBeUndefined();

    fireEvent.change(input, { target: { value: '__/__' } });
    expect(onChange).toHaveBeenCalledWith({ target: { value: '' } });

    fireEvent.change(input, { target: { value: '12/34' } });
    expect(onChange).toHaveBeenLastCalledWith({ target: { value: '12/34' } });
  });

  it('uses custom placeholder char and respects forceShowPlaceholder', () => {
    const onChange = vi.fn();
    render(
      <InputMask
        inputMask="99/99"
        inputMaskPlaceholderChar="•"
        placeholder="DD/MM"
        forceShowPlaceholder
        onChange={onChange}
      />,
    );

    const input = screen.getByTestId<HTMLInputElement>('imask');
    expect(input.placeholder).toBe('DD/MM');
    expect(store.props.maskChar).toBe('•');

    fireEvent.change(input, { target: { value: '01/02' } });
    expect(onChange).toHaveBeenCalledWith({ target: { value: '01/02' } });
  });

  // Extra case: supports array mask and replaces all regexp characters with provided char
  it('generates placeholder for array mask', () => {
    render(
      <InputMask
        inputMask={['9', '9', '-', 'a', 'A'] as any}
        inputMaskPlaceholderChar="#"
        onChange={() => {}}
      />,
    );

    const input = screen.getByTestId<HTMLInputElement>('imask');
    expect(input.placeholder).toBe('##-##');
  });
});
