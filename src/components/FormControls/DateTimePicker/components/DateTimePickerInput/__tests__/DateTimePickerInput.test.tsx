import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import {
  render, screen, within, fireEvent,
} from '#shared/utils/testUtils';
import DateTimePickerInput from '../DateTimePickerInput';

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: ({
    id,
    name,
    placeholder,
    value,
    tabIndex,
    disabled,
    onClick,
    onFocus,
    onChangeEvent,
    inputMask,
    inputRef,
    suffix,
    error,
    description,
    forceShowPlaceholder,
  }: any) => (
    <div>
      <input
        data-xpath="input"
        data-id={id || ''}
        data-name={name || ''}
        data-placeholder={placeholder || ''}
        data-value={value || ''}
        data-tab-index={tabIndex || ''}
        data-disabled={String(!!disabled)}
        data-has-mask={String(!!inputMask)}
        data-mask-len={Array.isArray(inputMask) ? String(inputMask.length) : 'na'}
        data-has-inputref={String(!!inputRef)}
        data-error={error ? 'true' : 'false'}
        data-description={description || ''}
        data-force-show={String(!!forceShowPlaceholder)}
        onClick={onClick}
        onFocus={onFocus}
      />
      <button data-xpath="trigger-change" onClick={() => onChangeEvent?.({ target: { value: 'x' } })} />
      <div data-xpath="suffix">{suffix}</div>
    </div>
  ),
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ disabled, children }: any) => (
    <button data-xpath="icon-button" data-disabled={String(!!disabled)}>{children}</button>
  ),
}));

vi.mock('#web-components/components/Icons/CalendarIcon', () => ({
  __esModule: true,
  default: () => <svg data-xpath="calendar-icon" />,
}));

describe('DateTimePickerInput', () => {
  it('renders and passes props, generates mask, renders suffix, wires events and ref', () => {
    const onClick = vi.fn();
    const onFocus = vi.fn();
    const onChange = vi.fn();
    const ref = { current: null as any };

    render(
      <DateTimePickerInput
        id="id1"
        name="my"
        placeholder="Ph"
        value="2025-01-02"
        tabIndex="-1"
        onClick={onClick}
        onFocus={onFocus}
        onChange={onChange}
        description="desc"
        format="dd/MM/yyyy HH:mm a"
        locale="en"
        disabled={false}
        inputDisabled={false}
        ref={ref as any}
        error={{ type: 'error', message: 'err' } as any}
      />,
    );

    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('data-id', 'id1');
    expect(input).toHaveAttribute('data-name', 'my');
    expect(input).toHaveAttribute('data-placeholder', 'Ph');
    expect(input).toHaveAttribute('data-value', '2025-01-02');
    expect(input).toHaveAttribute('data-tab-index', '-1');
    expect(input).toHaveAttribute('data-disabled', 'false');
    expect(input).toHaveAttribute('data-has-mask', 'true');
    expect(input).toHaveAttribute('data-mask-len', expect.stringMatching(/^\d+$/));
    expect(input).toHaveAttribute('data-has-inputref', 'true');
    expect(input).toHaveAttribute('data-error', 'true');
    expect(input).toHaveAttribute('data-description', 'desc');
    expect(input).toHaveAttribute('data-force-show', 'true');

    fireEvent.click(input);
    fireEvent.focus(input);
    const changeBtn = screen.getByTestId('trigger-change');
    fireEvent.click(changeBtn);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalled();

    const suffix = screen.getByTestId('suffix');
    const iconButton = within(suffix).getByTestId('icon-button');
    expect(iconButton).toHaveAttribute('data-disabled', 'false');
    expect(within(iconButton).getByTestId('calendar-icon')).toBeInTheDocument();
  });

  it('handles MMM mask and enables mask array', () => {
    render(
      <DateTimePickerInput
        id="id2"
        name="nm"
        format="dd MMM yyyy"
        locale="en"
        description=""
      />,
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('data-has-mask', 'true');
    expect(input).toHaveAttribute('data-mask-len', expect.stringMatching(/^\d+$/));
  });

  // extra case: MMMM disables mask entirely
  it('disables mask for MMMM formats and respects disabled vs inputDisabled for input vs suffix', () => {
    render(
      <DateTimePickerInput
        id="id3"
        name="nm"
        format="dd MMMM yyyy"
        locale="en"
        disabled={false}
        inputDisabled
      />,
    );
    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('data-has-mask', 'false');
    expect(input).toHaveAttribute('data-mask-len', 'na');

    const iconButton = screen.getByTestId('icon-button');
    expect(iconButton).toHaveAttribute('data-disabled', 'false');
    expect(input).toHaveAttribute('data-disabled', 'true');
  });
});
