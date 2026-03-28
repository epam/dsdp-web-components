import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

// Import the settings factory after mocking
import settingsFactory from '../CustomFieldSetSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

// Mock the base fieldset form factory so it returns and captures the passed schema.
vi.mock('formiojs/components/fieldset/Fieldset.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomFieldSetSettings', () => {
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

    // Ensure the mocked base factory was called and captured the schema
    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('display');
  });

  it('display contains collapsible and collapsed with correct conditional JSON', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    expect(display).toBeDefined();

    const collapsible = display.components.find((c: any) => c.key === 'collapsible');
    expect(collapsible).toBeDefined();
    expect(collapsible.type).toBe('checkbox');
    expect(collapsible.input).toBe(true);

    const collapsed = display.components.find((c: any) => c.key === 'collapsed');
    expect(collapsed).toBeDefined();
    expect(collapsed.type).toBe('checkbox');
    expect(collapsed.input).toBe(true);
    expect(collapsed.conditional).toBeDefined();
    expect(collapsed.conditional.json).toEqual({ '===': [{ var: 'data.collapsible' }, true] });
  });

  it('logic and layout sections are marked as ignored', () => {
    const form = settingsFactory();
    const logic = form.find((s: any) => s.key === 'logic');
    const layout = form.find((s: any) => s.key === 'layout');
    expect(logic).toBeDefined();
    expect(layout).toBeDefined();
    expect(logic.ignore).toBe(true);
    expect(layout.ignore).toBe(true);
  });
});
