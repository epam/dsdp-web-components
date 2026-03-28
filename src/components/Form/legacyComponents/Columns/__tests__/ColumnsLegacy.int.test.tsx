import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import ColumnsLegacy from '../LegacyColumns';

const store = vi.hoisted(() => ({
  addCalls: [] as string[][],
  baseFormArgs: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockColumns {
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
  (MockColumns as any).builderInfo = { title: 'MockColumns' };
  return {
    __esModule: true,
    Components: { components: { columns: MockColumns } },
  };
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

vi.mock('formiojs/components/columns/Columns.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('ColumnsLegacy', () => {
  it('schema, builderInfo and defaultSchema behave as expected', () => {
    render(<div />);
    const schema = (ColumnsLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    expect(schema.type).toBeDefined();
    expect(schema.key).toBe('columnsLegacy');

    const info = (ColumnsLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((ColumnsLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base columns form and returns config', () => {
    render(<div />);
    expect((ColumnsLegacy as any).editForm).toBeDefined();
    const res = (ColumnsLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (ColumnsLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  // Extra case: handles missing customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (ColumnsLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
