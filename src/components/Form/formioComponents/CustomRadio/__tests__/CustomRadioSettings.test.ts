import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

import settingsFactory from '../CustomRadioSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

// Mock the base radio form factory to capture and return the schema passed to it.
vi.mock('formiojs/components/radio/Radio.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomRadioSettings', () => {
  beforeEach(() => {
    store.baseArgs = null;
    store.restArgs = null;
  });

  it('returns top-level sections including display, data, validation, api, logic, layout and conditional', () => {
    const form = settingsFactory();
    expect(Array.isArray(form)).toBe(true);

    const keys = form.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');

    // ensure the mocked base factory was invoked and captured the schema
    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('display');
  });

  it('data contains a "values" datagrid with defaultValue and components', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');
    expect(data).toBeDefined();

    const values = data.components.find((c: any) => c.key === 'values');
    expect(values).toBeDefined();
    expect(values.type).toBe('datagrid');
    expect(values.input).toBe(true);
    // defaultValue should be an array with at least one object containing label and value keys
    expect(Array.isArray(values.defaultValue)).toBe(true);
    expect(values.defaultValue.length).toBeGreaterThanOrEqual(1);
    const dv0 = values.defaultValue[0];
    expect(dv0).toHaveProperty('label');
    expect(dv0).toHaveProperty('value');
    // components for the datagrid should exist
    expect(Array.isArray(values.components)).toBe(true);
    expect(values.components.length).toBeGreaterThanOrEqual(0);
  });

  it('layout section is present and marked as ignored', () => {
    const form = settingsFactory();
    const layout = form.find((s: any) => s.key === 'layout');
    expect(layout).toBeDefined();
    expect(layout.ignore).toBe(true);
  });
});
