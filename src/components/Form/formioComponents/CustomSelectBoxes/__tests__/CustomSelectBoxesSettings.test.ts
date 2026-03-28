import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

import settingsFactory from '../CustomSelectBoxesSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

vi.mock('formiojs/components/selectboxes/SelectBoxes.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomSelectBoxesSettings', () => {
  beforeEach(() => {
    store.baseArgs = null;
    store.restArgs = null;
  });

  it('returns top-level sections including data, validation and conditional', () => {
    const form = settingsFactory();
    expect(Array.isArray(form)).toBe(true);

    const keys = form.map((s: any) => s.key);
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('conditional');

    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('data');
  });

  it('data contains a "values" datagrid with defaultValue and label/value/shortcut components', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');
    expect(data).toBeDefined();

    const values = data.components.find((c: any) => c.key === 'values');
    expect(values).toBeDefined();
    expect(values.type).toBe('datagrid');
    expect(values.input).toBe(true);
    expect(Array.isArray(values.defaultValue)).toBe(true);
    expect(values.defaultValue.length).toBeGreaterThanOrEqual(1);

    const comps = values.components;
    const label = comps.find((c: any) => c.key === 'label');
    const value = comps.find((c: any) => c.key === 'value');
    const shortcut = comps.find((c: any) => c.key === 'shortcut');

    expect(label).toBeDefined();
    expect(value).toBeDefined();
    expect(shortcut).toBeDefined();

    expect(label.type).toBe('textfield');
    expect(label.input).toBe(true);
    expect(label.validate).toBeDefined();
    expect(label.validate.required).toBe(true);

    expect(value.type).toBe('textfield');
    expect(value.input).toBe(true);
    expect(value.allowCalculateOverride).toBe(true);
    expect(value.calculateValue).toBeDefined();
    expect(value.validate).toBeDefined();
    expect(value.validate.required).toBe(true);

    expect(shortcut.type).toBe('select');
    expect(shortcut.input).toBe(true);
    expect(shortcut.data).toBeDefined();
    expect(typeof shortcut.data.custom).toBe('function');
    expect(shortcut.valueProperty).toBe('value');
    expect(shortcut.template).toBe('{{ item.label }}');
    expect(typeof shortcut.customDefaultValue).toBe('function');
  });
});
