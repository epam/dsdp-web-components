import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import LegacyContent from '../LegacyContent';

const store = vi.hoisted(() => ({
  addCalls: [] as string[][],
  baseFormArgs: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockContent {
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
  }
  (MockContent as any).builderInfo = { title: 'MockContent' };
  return {
    __esModule: true,
    Components: { components: { content: MockContent } },
  };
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

vi.mock('formiojs/components/content/Content.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('LegacyContent', () => {
  it('schema, builderInfo and defaultSchema behave as expected', () => {
    render(<div />);
    const schema = (LegacyContent as any).schema();
    expect(schema.mocked).toBe(true);
    expect(schema.type).toBeDefined();
    expect(schema.key).toBe('contentLegacy');

    const info = (LegacyContent as any).builderInfo;
    expect(info.schema).toStrictEqual((LegacyContent as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base content form and returns config', () => {
    render(<div />);
    expect((LegacyContent as any).editForm).toBeDefined();
    const res = (LegacyContent as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (LegacyContent as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  // Extra case: handles missing customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (LegacyContent as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
