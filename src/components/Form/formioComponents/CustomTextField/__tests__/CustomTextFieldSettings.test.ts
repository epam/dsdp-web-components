import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

import settingsFactory from '../CustomTextFieldSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

vi.mock('formiojs/components/textfield/TextField.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomTextFieldSettings', () => {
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

    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('display');
  });

  it('display contains autocomplete override with defaultValue "on"', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    expect(display).toBeDefined();

    const autocomplete = display.components.find((c: any) => c.key === 'autocomplete');
    expect(autocomplete).toBeDefined();
    expect(autocomplete.defaultValue).toBe('on');
    expect(autocomplete.overrideEditForm).toBe(true);
  });

  it('data contains phoneInput checkbox with defaultValue false', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');
    expect(data).toBeDefined();

    const phone = data.components.find((c: any) => c.key === 'phoneInput');
    expect(phone).toBeDefined();
    expect(phone.type).toBe('checkbox');
    expect(phone.input).toBe(true);
    expect(phone.defaultValue).toBe(false);
  });

  it('validation contains trimSpaces checkbox with defaultValue false', () => {
    const form = settingsFactory();
    const validation = form.find((s: any) => s.key === 'validation');
    expect(validation).toBeDefined();

    const trim = validation.components.find((c: any) => c.key === 'trimSpaces');
    expect(trim).toBeDefined();
    expect(trim.type).toBe('checkbox');
    expect(trim.input).toBe(true);
    expect(trim.defaultValue).toBe(false);
  });
});
