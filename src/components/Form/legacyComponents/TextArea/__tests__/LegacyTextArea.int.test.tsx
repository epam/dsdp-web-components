import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import TextAreaLegacy from '../LegacyTextArea';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
}));

vi.mock('#web-components/components/Formio', () => {
  class MockTextArea {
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

    static readonly builderInfo = { title: 'MockTextArea' };
  }
  return { __esModule: true, Components: { components: { textarea: MockTextArea } } };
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

vi.mock('formiojs/components/textarea/TextArea.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('TextAreaLegacy', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addCalls = [];
  });

  it('schema and builderInfo present and defaultSchema works', () => {
    render(<div />);
    const schema = (TextAreaLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/textarea/);
    const info = (TextAreaLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((TextAreaLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base TextArea form and returns config', () => {
    render(<div />);
    expect((TextAreaLegacy as any).editForm).toBeDefined();
    const res = (TextAreaLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (TextAreaLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  // Extra case: handles undefined customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (TextAreaLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
