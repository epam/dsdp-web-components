import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import DateTimeLegacy from '../LegacyDateTime';

const store = vi.hoisted(() => ({
  addCalls: [] as string[][],
  baseFormArgs: null as any,
}));

vi.mock('flatpickr/dist/l10n/uk', () => ({
  __esModule: true,
  default: { uk: 'uk-locale', en: 'en-locale' },
}));

vi.mock('#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent', () => ({
  __esModule: true,
  withLegacyComponent: (Base: any) => Base,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockDateTime {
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

    static builderInfo = { title: 'MockDateTime' };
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

describe('DateTimeLegacy', () => {
  it('schema and builderInfo are present and defaultSchema works', () => {
    render(<div />);
    const schema = (DateTimeLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/date|time/);
    const info = (DateTimeLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((DateTimeLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base dateTime form and returns config', () => {
    render(<div />);
    expect((DateTimeLegacy as any).editForm).toBeDefined();
    const res = (DateTimeLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor sets widget.locale from options.language and merges customClass', () => {
    render(<div />);
    const inst = new (DateTimeLegacy as any)({ customClass: 'prev' }, { language: 'uk' }, {});
    expect(inst.component.widget).toBeDefined();
    expect(inst.component.widget.locale).toBe('uk-locale');
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  // Extra case: handles undefined customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (DateTimeLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
