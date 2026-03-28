import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import FieldSetLegacy from '../LegacyFieldSet';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
  modifyCalledWith: null as any,
  baseReceivedRow: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockFieldSet {
    component: any;

    options: any;

    data: any;

    root: any = {};

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static readonly builderInfo = { title: 'MockFieldSet' };

    checkCondition(row: any) {
      store.baseReceivedRow = row;
      return true;
    }
  }
  return { __esModule: true, Components: { components: { fieldset: MockFieldSet } } };
});

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    store.addCalls.push(classes);
    return classes.filter(Boolean).join(' ');
  },
  modifySelectRowData: (component: any, root: any, row: any) => {
    store.modifyCalledWith = { component, root, row };
    row._modified = true;
    return row;
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { bootstrapComponent: 'bootstrap' },
  defaultApiFields: [{ k: 'api' }],
}));

vi.mock('formiojs/components/fieldset/Fieldset.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('FieldSetLegacy', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addCalls = [];
    store.modifyCalledWith = null;
    store.baseReceivedRow = null;
  });

  it('schema and builderInfo are present and defaultSchema works', () => {
    render(<div />);
    const schema = (FieldSetLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/fieldset/);
    const info = (FieldSetLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((FieldSetLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base fieldset form and returns config', () => {
    render(<div />);
    expect((FieldSetLegacy as any).editForm).toBeDefined();
    const res = (FieldSetLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (FieldSetLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  it('checkCondition uses modifySelectRowData and forwards modified row to super', () => {
    render(<div />);
    const inst = new (FieldSetLegacy as any)({}, {}, {});
    const row = { r: 1 };
    inst.checkCondition(row, {});
    expect(store.modifyCalledWith).toBeTruthy();
    expect(store.baseReceivedRow).toEqual({ r: 1, _modified: true });
  });

  // Extra case: handles undefined customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (FieldSetLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
