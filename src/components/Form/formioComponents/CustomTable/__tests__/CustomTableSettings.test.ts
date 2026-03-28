import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

import settingsFactory from '../CustomTableSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

vi.mock('formiojs/components/table/Table.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomTableSettings', () => {
  beforeEach(() => {
    store.baseArgs = null;
    store.restArgs = null;
  });

  it('returns top-level sections including display, api, logic, layout and conditional', () => {
    const form = settingsFactory();
    expect(Array.isArray(form)).toBe(true);

    const keys = form.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');

    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('display');
  });

  it('display contains numRows and numCols with proper validation', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    expect(display).toBeDefined();

    const numRows = display.components.find((c: any) => c.key === 'numRows');
    expect(numRows).toBeDefined();
    expect(numRows.validate).toBeDefined();
    expect(numRows.validate.min).toBe(1);
    expect(numRows.validate.required).toBe(true);

    const numCols = display.components.find((c: any) => c.key === 'numCols');
    expect(numCols).toBeDefined();
    expect(numCols.validate).toBeDefined();
    expect(numCols.validate.min).toBe(1);
    expect(numCols.validate.max).toBe(12);
    expect(numCols.validate.required).toBe(true);
  });

  it('cellAlignment exists with correct data values, dropdown and overrideEditForm', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    const cellAlignment = display.components.find((c: any) => c.key === 'cellAlignment');
    expect(cellAlignment).toBeDefined();
    expect(cellAlignment.data).toBeDefined();
    expect(Array.isArray(cellAlignment.data.values)).toBe(true);

    const values = cellAlignment.data.values.map((v: any) => v.value);
    expect(values).toContain('left');
    expect(values).toContain('center');
    expect(cellAlignment.dropdown).toBe('top');
    expect(cellAlignment.overrideEditForm).toBe(true);
  });
});
