import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import EditGridLegacy from '../LegacyEditGrid';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
  calcCalled: false,
  setValueCalledWith: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockEditGrid {
    component: any;

    options: any;

    data: any;

    builderMode = false;

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static builderInfo = { title: 'MockEditGrid' };

    calculateComponentValue(_data: any, _flags: any, _row: any) {
      store.calcCalled = true;
      return true;
    }

    setValue(value: any, flags: any) {
      store.setValueCalledWith = { value, flags };
      return true;
    }
  }
  return { __esModule: true, Components: { components: { editgrid: MockEditGrid } } };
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

vi.mock('formiojs/components/editgrid/EditGrid.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('EditGridLegacy', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addCalls = [];
    store.calcCalled = false;
    store.setValueCalledWith = null;
  });

  it('schema and builderInfo are present and defaultSchema works', () => {
    render(<div />);
    const schema = (EditGridLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/editgrid|edit/);
    const info = (EditGridLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((EditGridLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base editgrid form and returns config', () => {
    render(<div />);
    expect((EditGridLegacy as any).editForm).toBeDefined();
    const res = (EditGridLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (EditGridLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  it('calculateComponentValue returns false in builderMode and delegates otherwise', () => {
    render(<div />);
    const inst = new (EditGridLegacy as any)({}, {}, {});
    inst.builderMode = true;
    const r1 = inst.calculateComponentValue({}, {}, {});
    expect(r1).toBe(false);

    inst.builderMode = false;
    const r2 = inst.calculateComponentValue({}, {}, {});
    expect(r2).toBe(true);
    expect(store.calcCalled).toBe(true);
  });

  it('setValue returns false when value is not array and delegates when array', () => {
    render(<div />);
    const inst = new (EditGridLegacy as any)({}, {}, {});
    const r1 = inst.setValue('not-array' as any, {});
    expect(r1).toBe(false);

    const arr = [1, 2];
    const r2 = inst.setValue(arr, { flags: true });
    expect(r2).toBe(true);
    expect(store.setValueCalledWith.value).toBe(arr);
    expect(store.setValueCalledWith.flags).toEqual({ flags: true });
  });

  // Extra case: handles undefined customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (EditGridLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
