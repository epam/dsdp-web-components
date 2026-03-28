import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import TimePicker from '../TimePicker';

const store = vi.hoisted(() => ({ inputs: [] as any[] }));

vi.mock('#web-components/components/Divider', () => ({
  __esModule: true,
  default: ({ className }: any) => <hr data-xpath="divider" data-class={className || ''} />,
}));

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: (props: any) => {
    store.inputs.push(props);
    return (
      <input
        data-xpath={`input-${props.name}`}
        data-name={props.name}
        data-type={props.type}
        data-value={props.value}
        data-class={props.className || ''}
        data-input-props-class={props.inputProps?.className || ''}
        data-inputProps-max={String(props.inputProps?.max ?? '')}
        data-inputProps-min={String(props.inputProps?.min ?? '')}
        data-InputProps-class={props.InputProps?.className || ''}
      />
    );
  },
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className }: any) => <span data-xpath="typography" className={className}>{children}</span>,
}));

describe('TimePicker', () => {
  const classes = {
    divider: 'dividerClass',
    root: 'rootClass',
    inputText: 'inputTextClass',
    input: 'inputClass',
    separator: 'separatorClass',
  } as any;

  beforeEach(() => {
    store.inputs = [];
  });

  it('renders inputs with provided value and wires change handlers', () => {
    const onChange = vi.fn();
    render(<TimePicker classes={classes} value="12:34" onChange={onChange} />);

    const divider = screen.getByTestId('divider');
    expect(divider).toHaveAttribute('data-class', 'dividerClass');

    const hours = screen.getByTestId('input-hours');
    const minutes = screen.getByTestId('input-minutes');

    expect(hours).toHaveAttribute('data-name', 'hours');
    expect(hours).toHaveAttribute('data-type', 'number');
    expect(hours).toHaveAttribute('data-value', '12');
    expect(hours).toHaveAttribute('data-class', 'ssd');
    expect(hours).toHaveAttribute('data-inputProps-max', '24');
    expect(hours).toHaveAttribute('data-inputProps-min', '0');
    expect(hours).toHaveAttribute('data-input-props-class', 'inputTextClass');
    expect(hours).toHaveAttribute('data-InputProps-class', 'inputClass');

    expect(minutes).toHaveAttribute('data-name', 'minutes');
    expect(minutes).toHaveAttribute('data-type', 'number');
    expect(minutes).toHaveAttribute('data-value', '34');
    expect(minutes).toHaveAttribute('data-inputProps-max', '59');
    expect(minutes).toHaveAttribute('data-inputProps-min', '0');
    expect(minutes).toHaveAttribute('data-input-props-class', 'inputTextClass');
    expect(minutes).toHaveAttribute('data-InputProps-class', 'inputClass');

    const sep = screen.getByTestId('typography');
    expect(sep).toHaveTextContent(':');
    expect(sep).toHaveClass('separatorClass');

    const hoursProps = store.inputs.find((p) => p?.name === 'hours');
    const minutesProps = store.inputs.find((p) => p?.name === 'minutes');
    expect(hoursProps).toBeTruthy();
    expect(minutesProps).toBeTruthy();

    hoursProps.onChange(5);
    expect(onChange).toHaveBeenCalledWith('05:34');

    minutesProps.onChange(3);
    expect(onChange).toHaveBeenCalledWith('12:03');
  });

  it('renders defaults and pads null changes', () => {
    // extra case: null value is padded to 00
    const onChange = vi.fn();
    render(<TimePicker classes={classes} onChange={onChange} />);

    const hours = screen.getByTestId('input-hours');
    const minutes = screen.getByTestId('input-minutes');
    expect(hours).toHaveAttribute('data-value', '00');
    expect(minutes).toHaveAttribute('data-value', '00');

    const hoursProps = store.inputs.find((p) => p?.name === 'hours');
    const minutesProps = store.inputs.find((p) => p?.name === 'minutes');
    expect(hoursProps).toBeTruthy();
    expect(minutesProps).toBeTruthy();

    hoursProps.onChange(null);
    expect(onChange).toHaveBeenCalledWith('00:00');

    minutesProps.onChange(null);
    expect(onChange).toHaveBeenCalledWith('00:00');
  });
});
