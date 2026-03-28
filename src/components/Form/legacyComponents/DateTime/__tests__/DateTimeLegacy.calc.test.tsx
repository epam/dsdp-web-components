import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import DateTimeLegacy from '../LegacyDateTime';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
}));

vi.mock('flatpickr/dist/l10n/uk', () => ({
  __esModule: true,
  default: { uk: 'uk-locale', en: 'en-locale' },
}));

vi.mock('#web-components/components/Formio', () => {
  class MockDateTime {
    component: any;

    options: any;

    data: any;

    dataValue: any;

    rootValue: any;

    root: any;

    visible = true;

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
      this.root = { options: {} };
      this.dataValue = undefined;
      this.rootValue = {};
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static readonly builderInfo = { title: 'MockDateTime' };

    t(s: string) { return `t:${s}`; }

    errorMessage(code: string) { return code; }
  }
  return { __esModule: true, Components: { components: { datetime: MockDateTime } } };
});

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

vi.mock('formiojs/components/datetime/DateTime.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('DateTimeLegacy calculation logic', () => {
  it('doValueCalculation calls evaluate and returns result', () => {
    render(<div />);
    const inst = new (DateTimeLegacy as any)({}, {}, {});
    inst.evaluate = vi.fn((expr: any) => `EVAL:${expr}`);
    inst.component = inst.component || {};
    inst.component.calculateValue = 'v';
    const res = inst.doValueCalculation(
      'v',
      {},
      {},
      { fromSubmission: false, isReordered: false, dataSourceInitialLoading: false },
    );
    expect(res).toBe('EVAL:v');
    expect(inst.evaluate).toHaveBeenCalled();
  });

  it('calculateComponentValue returns false when readOnly or no calculateValue', () => {
    render(<div />);
    const commonFlags = { fromSubmission: false, isReordered: false, dataSourceInitialLoading: false };
    const inst = new (DateTimeLegacy as any)({}, { readOnly: true, pdf: false }, {});
    inst.component = {};
    const r1 = inst.calculateComponentValue({}, commonFlags, {});
    expect(r1).toBe(false);

    const inst2 = new (DateTimeLegacy as any)({}, { readOnly: false }, {});
    inst2.component = {};
    const r2 = inst2.calculateComponentValue({}, commonFlags, {});
    expect(r2).toBe(false);
  });

  it('calculateComponentValue respects shouldBeCleared when hidden and clearOnHide', () => {
    render(<div />);
    const commonFlags = { fromSubmission: false, isReordered: false, dataSourceInitialLoading: false };
    const inst = new (DateTimeLegacy as any)({ hidden: true, clearOnHide: true }, {}, {});
    inst.visible = false;
    inst.rootPristine = false;
    inst.component.persistent = false;
    inst.component.calculateValue = 'calc';
    const r = inst.calculateComponentValue({}, commonFlags, {});
    expect(r).toBe(false);
  });

  it('calculateComponentValue performs calculation and calls setValue when changed', () => {
    render(<div />);
    const commonFlags: any = { fromSubmission: false, isReordered: false, dataSourceInitialLoading: false };
    const inst = new (DateTimeLegacy as any)({}, {}, {});
    inst.component = { calculateValue: 'calc', allowCalculateOverride: false };
    inst.options = {};
    inst.dataValue = 'old';
    inst.evaluate = vi.fn(() => 'newVal');
    inst.setValue = vi.fn(() => true);
    inst.id = 'cid';
    const r = inst.calculateComponentValue({}, commonFlags, {});
    expect(inst.evaluate).toHaveBeenCalled();
    expect(inst.setValue).toHaveBeenCalledWith('newVal', commonFlags);
    expect(r).toBe(true);
    expect(commonFlags.triggeredComponentId).toBe('cid');
  });

  it('constructor sets widget.locale and merges customClass', () => {
    render(<div />);
    const inst = new (DateTimeLegacy as any)({ customClass: 'prev' }, { language: 'uk' }, {});
    expect(inst.component.widget).toBeDefined();
    expect(inst.component.widget.locale).toBe('uk-locale');
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
  });

  // Extra case: editForm delegates to base DateTime form
  it('editForm delegates to base DateTime form', () => {
    render(<div />);
    const res = (DateTimeLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
  });
});
