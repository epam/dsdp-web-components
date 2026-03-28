import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CustomDay from '../CustomDay';

import settingsForm from '../CustomDaySettings';

const store = vi.hoisted(() => ({ baseArgs: null as any }));

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  Components: {
    components: {
      day: class {
        foo: any;
      },
    },
  },
}));

vi.mock('formiojs/components/day/Day.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  I18N_SEPARATOR: ':',
  defaultConditionalFields: [{ k: 'cond1' }, { k: 'cond2' }],
  defaultDataFields: [{ k: 'data1' }],
  defaultValidationFields: [{ k: 'val1' }, { k: 'val2' }],
}));

function makeInstance(overrides: Partial<any> = {}) {
  const inst = new CustomDay() as any;
  Object.assign(inst, {
    component: { dayFirst: true },
    refs: {},
    showDay: true,
    showMonth: true,
    showYear: true,
    emptyValue: '__EMPTY__',
    hideInputLabels: false,
    t: (s: string) => `t:${s}`,
    ...overrides,
  });
  return inst;
}

describe('CustomDay', () => {
  it('returns emptyValue when no day, month and year are provided', () => {
    render(<div />);
    const inst = makeInstance({
      component: { dayFirst: true, defaultValue: undefined },
      refs: {},
    });
    const res = inst.getDate('');
    expect(res).toBe('__EMPTY__');
  });

  it('formats with day first and pads parts from refs', () => {
    render(<div />);
    const inst = makeInstance({
      component: { dayFirst: true },
      refs: {
        day: { value: '1' },
        month: { value: '2' },
        year: { value: '20' },
      },
    });
    const res = inst.getDate('');
    expect(res).toBe('01/02/0020');
  });

  it('formats with month first when dayFirst=false', () => {
    render(<div />);
    const inst = makeInstance({
      component: { dayFirst: false },
      refs: {
        day: { value: '1' },
        month: { value: '2' },
        year: { value: '20' },
      },
    });
    const res = inst.getDate('');
    expect(res).toBe('02/01/0020');
  });

  it('falls back to defaultValue when refs missing or NaN', () => {
    render(<div />);
    const inst = makeInstance({
      component: { dayFirst: true, defaultValue: '3/4/2022' },
      refs: {
        day: { value: 'NaN' },
        month: { value: 'NaN' },
        year: { value: 'NaN' },
      },
    });
    const res = inst.getDate('');
    expect(res).toBe('03/04/2022');
  });

  // Extra case: months getter uses placeholder or label and caches the array
  it('builds months list with placeholder and caches the result', () => {
    render(<div />);
    const inst = makeInstance({
      component: { fields: { month: { placeholder: 'Select' } } },
      hideInputLabels: false,
    });
    const first = inst.months as Array<{ value: any; label: string }>;
    expect(first[0]).toEqual({ value: '', label: 'Select' });
    expect(first[1].label).toMatch(/^t:customFormioComponents/);
    const second = inst.months;
    expect(second).toBe(first);
  });

  it('exposes real settings form through static editForm and passes correct sections to baseForm', () => {
    render(<div />);
    expect(CustomDay.editForm).toBe(settingsForm);

    const result = (CustomDay.editForm as () => any)();
    expect(Array.isArray(store.baseArgs)).toBe(true);
    expect(store.baseArgs).toHaveLength(3);
    expect(store.baseArgs[0].key).toBe('data');
    expect(store.baseArgs[0].components).toEqual([{ k: 'data1' }]);
    expect(store.baseArgs[1].key).toBe('validation');
    expect(store.baseArgs[1].components).toEqual([{ k: 'val1' }, { k: 'val2' }]);
    expect(store.baseArgs[2].key).toBe('conditional');
    expect(store.baseArgs[2].components).toEqual([{ k: 'cond1' }, { k: 'cond2' }]);
    expect(result).toEqual({ passed: store.baseArgs });
  });
});
