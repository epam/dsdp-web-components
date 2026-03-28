import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import RadioLegacy from '../LegacyRadio';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
}));

vi.mock('#web-components/components/Formio', () => {
  class MockRadio {
    component: any;

    options: any;

    data: any;

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static readonly builderInfo = { title: 'MockRadio' };

    getValueAsString(val: any) {
      return String(val);
    }
  }
  return { __esModule: true, Components: { components: { radio: MockRadio } } };
});

vi.mock('#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent', () => ({
  __esModule: true,
  withLegacyComponent: (Base: any) => Base,
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    store.addCalls.push(classes);
    return classes.filter(Boolean).join(' ');
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { bootstrapComponent: 'bootstrap' },
  defaultApiFields: [{ k: 'api' }],
}));

vi.mock('formiojs/components/radio/Radio.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('RadioLegacy', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addCalls = [];
  });

  it('getValueAsString normalizes false to "false" and passes other values', () => {
    render(<div />);
    const inst = new (RadioLegacy as any)({}, {}, {});
    // false should become "false"
    const outFalse = inst.getValueAsString(false);
    expect(outFalse).toBe('false');
    // string value passes through as-is
    const outStr = inst.getValueAsString('abc');
    expect(outStr).toBe('abc');
    // number gets stringified
    const outNum = inst.getValueAsString(5);
    expect(outNum).toBe('5');
  });

  it('schema and builderInfo present and defaultSchema works', () => {
    render(<div />);
    const schema = (RadioLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/radio/);
    const info = (RadioLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((RadioLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base radio form and returns config', () => {
    render(<div />);
    const res = (RadioLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass and handles undefined', () => {
    render(<div />);
    const inst = new (RadioLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);

    const inst2 = new (RadioLegacy as any)({}, {}, {});
    expect(typeof inst2.component.customClass).toBe('string');
  });

  // Extra case: ensures getValueAsString handles boolean true as "true"
  it('handles true as "true" in getValueAsString', () => {
    render(<div />);
    const inst = new (RadioLegacy as any)({}, {}, {});
    expect(inst.getValueAsString(true)).toBe('true');
  });
});
