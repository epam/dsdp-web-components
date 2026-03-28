import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import DateTimePicker from '../DateTimePicker';

const hoisted = vi.hoisted(() => ({
  store: { lastProps: undefined as any },
  mockRegister: vi.fn(),
}));

vi.mock('react-datepicker', () => ({
  __esModule: true,
  default: (props: any) => {
    hoisted.store.lastProps = props;
    return <div data-xpath="react-datepicker" />;
  },
  registerLocale: hoisted.mockRegister,
}));

describe('DateTimePicker', () => {
  const baseProps = {
    id: 'dt',
    value: null as string | null,
    onChange: vi.fn(),
    classes: { calendar: 'cal', hidden: 'hid' } as any,
    isLessThanTabletL: true,
    enableDate: true,
    enableTime: true,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.store.lastProps = undefined;
  });

  it('registers default locale on mount and passes computed props to DatePicker', () => {
    render(<DateTimePicker {...baseProps} placeholder="Pick" tabIndex="-1" />);
    expect(hoisted.mockRegister).toHaveBeenCalled();
    const p = hoisted.store.lastProps;
    expect(p).toBeDefined();
    expect(p.id).toBe('dt');
    expect(p.placeholderText).toBe('Pick');
    expect(p.locale).toBe('en');
    expect(p.dateFormat).toBe('yyyy-MM-dd HH:mm');
    expect(p.showTimeInput).toBe(true);
    expect(p.showTimeSelectOnly).toBe(false);
    expect(p.withPortal).toBe(true);
    expect(p.tabIndex).toBe(-1);
    expect(p.calendarClassName).toContain('cal');
  });

  it('parses selected date from ISO value and provides baseline dayClassName', () => {
    render(<DateTimePicker {...baseProps} value="2021-07-10T11:12:13.000Z" />);
    const p = hoisted.store.lastProps;
    expect(p.selected).toBeInstanceOf(Date);
    expect(String(p.dayClassName())).not.toContain('hid');
  });

  it('filterDate delegates to checkDateDisabled when provided', () => {
    const targetISO = '2022-01-01T00:00:00.000Z';
    const check = vi.fn((d?: string) => d !== targetISO);
    render(<DateTimePicker {...baseProps} checkDateDisabled={check} />);
    const p = hoisted.store.lastProps;
    const d1 = new Date('2022-01-01T00:00:00.000Z');
    const d2 = new Date('2022-01-02T00:00:00.000Z');
    expect(p.filterDate(d1)).toBe(false);
    expect(p.filterDate(d2)).toBe(true);
    expect(check).toHaveBeenCalled();
  });

  it('setValue formats: date+time ISO, date only, time only, and null', () => {
    const onChange = vi.fn();

    render(<DateTimePicker {...baseProps} onChange={onChange} />);
    hoisted.store.lastProps.onChange(new Date('2020-01-01T12:34:56.000Z'));
    expect(onChange).toHaveBeenLastCalledWith(expect.stringMatching(/^2020-01-01T12:34:56(\.\d+)?Z$/));

    onChange.mockClear();
    render(<DateTimePicker {...baseProps} onChange={onChange} enableTime={false} enableDate />);
    hoisted.store.lastProps.onChange(new Date('2020-05-15T08:09:10.000Z'));
    expect(onChange).toHaveBeenCalledWith(expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/));

    onChange.mockClear();
    render(<DateTimePicker {...baseProps} onChange={onChange} enableTime enableDate={false} />);
    hoisted.store.lastProps.onChange(new Date('2020-05-15T08:09:10.000Z'));
    expect(onChange).toHaveBeenCalledWith(expect.stringMatching(/^\d{2}:\d{2}:.+/));

    onChange.mockClear();
    render(<DateTimePicker {...baseProps} onChange={onChange} />);
    hoisted.store.lastProps.onChange(null);
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('respects provided locale prop', () => {
    render(<DateTimePicker {...baseProps} locale="uk" />);
    expect(hoisted.store.lastProps.locale).toBe('uk');
  });
});
