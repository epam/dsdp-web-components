import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

// Import the settings factory after mocking the dependency.
import settingsFactory from '../CustomEmailSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

// Mock the base email form factory so it returns the passed schema and captures extra args.
vi.mock('formiojs/components/email/Email.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomEmailSettings', () => {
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
  });

  it('display contains autocomplete with defaultValue "on" and overrideEditForm true', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    expect(display).toBeDefined();

    const autocomplete = display.components.find((c: any) => c.key === 'autocomplete');
    expect(autocomplete).toBeDefined();
    expect(autocomplete.defaultValue).toBe('on');
    expect(autocomplete.overrideEditForm).toBe(true);
  });

  it('layout section is present and marked as ignored', () => {
    const form = settingsFactory();
    const layout = form.find((s: any) => s.key === 'layout');
    expect(layout).toBeDefined();
    expect(layout.ignore).toBe(true);
  });

  it('forwards additional global settings to the base form', () => {
    const extra = { customGlobal: true };
    settingsFactory(extra as any);
    // base factory will capture rest args; check the first extra arg equals the object we passed
    expect(store.restArgs).toBeDefined();
    expect(store.restArgs[0]).toEqual(extra);
  });
});
