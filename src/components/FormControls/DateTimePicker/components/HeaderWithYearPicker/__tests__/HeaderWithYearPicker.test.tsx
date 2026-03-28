import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import {
  render, screen, fireEvent,
} from '#shared/utils/testUtils';
import HeaderWithYearPicker from '../HeaderWithYearPicker';

const store = vi.hoisted(() => ({ props: {} as any }));

vi.mock('#web-components/components/FormControls/Autocomplete', () => ({
  __esModule: true,
  default: (props: any) => {
    store.props = props;
    return (
      <div
        data-xpath="autocomplete"
        data-value-label={props.value?.label || ''}
        data-options-len={props.options?.length || 0}
        data-class-input={props.classes?.input || ''}
        data-class-input-root={props.classes?.inputRoot || ''}
        data-class-end-adornment={props.classes?.endAdornment || ''}
        data-class-popper={props.classes?.popper || ''}
        data-class-paper={props.classes?.paper || ''}
        data-class-clear-indicator={props.classes?.clearIndicator || ''}
        data-option-class={props.optionClassName || ''}
      />
    );
  },
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, ...rest }: any) => <span data-xpath="typography" {...rest}>{children}</span>,
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ onClick, children, ...rest }: any) => (
    <button data-xpath="icon-btn" onClick={onClick} {...rest}>{children}</button>
  ),
}));

describe('HeaderWithYearPicker', () => {
  const baseDate = new Date('2025-01-15T00:00:00.000Z');
  const classes = {
    'react-datepicker__custom-header': 'hdr',
    monthButtons: 'mb',
    monthText: 'mt',
    clearIndicator: 'ci',
    yearPopper: 'yp',
    yearPaper: 'ypp',
    yearInput: 'yi',
    yearInputRoot: 'yir',
    yearIcons: 'yic',
    option: 'opt',
  } as any;

  it('renders month, wires month buttons, configures and uses Autocomplete', () => {
    const decreaseMonth = vi.fn();
    const increaseMonth = vi.fn();
    const changeYear = vi.fn();
    const onYearOpenChange = vi.fn();

    render(
      <HeaderWithYearPicker
        decreaseMonth={decreaseMonth}
        increaseMonth={increaseMonth}
        date={baseDate}
        monthDate={baseDate}
        changeYear={changeYear}
        classes={classes}
        locale="en-US"
        onYearOpenChange={onYearOpenChange}
      />,
    );

    const header = screen.getByText(/January/i);
    expect(header).toBeInTheDocument();

    const btns = screen.getAllByTestId('icon-btn');
    expect(btns).toHaveLength(2);
    fireEvent.click(btns[0]);
    expect(decreaseMonth).toHaveBeenCalledTimes(1);
    fireEvent.click(btns[1]);
    expect(increaseMonth).toHaveBeenCalledTimes(1);

    const ac = screen.getByTestId('autocomplete');
    expect(ac).toHaveAttribute('data-value-label', '2025');
    expect(ac).toHaveAttribute('data-options-len', '201');
    expect(ac).toHaveAttribute('data-class-input', 'yi');
    expect(ac).toHaveAttribute('data-class-input-root', 'yir');
    expect(ac).toHaveAttribute('data-class-end-adornment', 'yic');
    expect(ac).toHaveAttribute('data-class-popper', 'yp');
    expect(ac).toHaveAttribute('data-class-paper', 'ypp');
    expect(ac).toHaveAttribute('data-class-clear-indicator', 'ci');
    expect(ac).toHaveAttribute('data-option-class', 'opt');

    store.props.onOpen?.({} as any);
    expect(onYearOpenChange).toHaveBeenCalledWith(true);
    store.props.onClose?.({} as any);
    expect(onYearOpenChange).toHaveBeenCalledWith(false);

    store.props.onChange?.({ value: '2026', label: '2026' });
    expect(changeYear).toHaveBeenCalledWith(2026);
  });

  it('handles year selection for current year boundary case', () => {
    // extra case: changing to the same year still calls changeYear
    const changeYear = vi.fn();
    render(
      <HeaderWithYearPicker
        decreaseMonth={vi.fn()}
        increaseMonth={vi.fn()}
        date={baseDate}
        monthDate={baseDate}
        changeYear={changeYear}
        classes={classes}
        locale="en-US"
        onYearOpenChange={vi.fn()}
      />,
    );
    const ac = screen.getByTestId('autocomplete');
    expect(ac).toBeInTheDocument();
    store.props.onChange?.({ value: '2025', label: '2025' });
    expect(changeYear).toHaveBeenCalledWith(2025);
  });
});
