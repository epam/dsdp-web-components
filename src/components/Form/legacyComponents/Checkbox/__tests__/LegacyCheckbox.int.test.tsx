import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CheckboxLegacy from '../LegacyCheckbox';

const store = vi.hoisted(() => ({
  addedClassesCalls: [] as string[][],
  baseFormArgs: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockCheckbox {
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
  (MockCheckbox as any).builderInfo = { title: 'MockCheckbox', builderSpecific: true };
  return {
    __esModule: true,
    Components: { components: { checkbox: MockCheckbox } },
  };
});

vi.mock('#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent', () => ({
  __esModule: true,
  withLegacyComponent: // identity HOC: return the base class unchanged so subclassing works
    (Base: any) => Base,
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    store.addedClassesCalls.push(classes);
    return classes.filter(Boolean).join(' ');
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { bootstrapComponent: 'bootstrap' },
  defaultApiFields: [{ k: 'api1' }],
}));

vi.mock('formiojs/components/checkbox/Checkbox.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('CheckboxLegacy', () => {
  it('schema, builderInfo and defaultSchema behave as expected', () => {
    render(<div />);
    const schema = (CheckboxLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    expect(Array.isArray(schema.type)).toBe(true);
    expect(schema.key).toBe('checkboxLegacy');

    const info = (CheckboxLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((CheckboxLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base checkbox form and returns config', () => {
    render(<div />);
    expect((CheckboxLegacy as any).editForm).toBeDefined();
    const res = (CheckboxLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (CheckboxLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addedClassesCalls.length).toBeGreaterThan(0);
  });

  // Extra case: supports empty customClass and still returns a string
  it('handles undefined customClass gracefully', () => {
    render(<div />);
    const inst = new (CheckboxLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
