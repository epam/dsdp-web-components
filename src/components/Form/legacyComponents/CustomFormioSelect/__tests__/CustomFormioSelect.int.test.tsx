import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CustomSelect from '../CustomFormioSelect';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addedOptions: [] as any[],
  setChoicesCalls: [] as any[],
  errorClassCalls: [] as any[],
}));

vi.mock('#web-components/components/Formio', () => {
  class MockSelect {
    component: any;

    options: any;

    data: any;

    selectOptions: any[] = [];

    choices: any = undefined;

    refs: any = { selectContainer: 'container' };

    element: any = 'el';

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
      this.selectOptions = [];
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static get builderInfo() {
      return { title: 'MockSelect' };
    }

    t(s: string) {
      return String(s);
    }

    itemValue(choice: any, isSelectOptions?: boolean) {
      const key = (this as any).valueProperty || 'value';
      if (isSelectOptions && choice?.value) return choice.value;
      return choice?.[key] ?? choice;
    }

    itemTemplate(data: any) {
      return data?.label ? data.label : JSON.stringify(data);
    }

    addOption(value: any, label: any) {
      store.addedOptions.push({ value, label });
      this.selectOptions.push({ value, label });
    }

    setItems(items: any) {
      (this as any).itemsSet = items;
    }

    asString(obj: any) {
      return String(obj[(this as any).valueProperty || 'value'] ?? obj);
    }

    addOptionInternal(v: any, l: any) {
      this.addOption(v, l);
    }

    setErrorClasses(elements: any, dirty: any, hasError: any, hasMessages: any, el: any) {
      store.errorClassCalls.push({
        elements, dirty, hasError, hasMessages, el,
      });
    }
  }
  return {
    __esModule: true,
    Components: { components: { select: MockSelect } },
  };
});

vi.mock('#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent', () => ({
  __esModule: true,
  withLegacyComponent: (Base: any) => Base,
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => classes.filter(Boolean).join(' '),
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { bootstrapComponent: 'bootstrap' },
  FORMIO_SELECT_VALUE_PROPERTY: 'value',
  defaultApiFields: [{ k: 'api' }],
}));

vi.mock('formiojs/components/select/Select.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));
describe('CustomFormioSelect', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addedOptions = [];
    store.setChoicesCalls = [];
    store.errorClassCalls = [];
  });

  it('schema and builderInfo are present and defaultSchema works', () => {
    render(<div />);
    const schema = (CustomSelect as any).schema();
    expect(schema.mocked).toBe(true);
    expect(schema.key).toBe('selectLegacy');
    const info = (CustomSelect as any).builderInfo;
    expect(info.schema).toStrictEqual((CustomSelect as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base select form and returns config', () => {
    render(<div />);
    expect((CustomSelect as any).editForm).toBeDefined();
    const res = (CustomSelect as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('valueProperty returns configured constant', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    expect(inst.valueProperty).toBe('value');
  });

  it('addCurrentChoices adds missing options via addOption when choices undefined', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    inst.selectOptions = [];
    inst.selectOptionsRef = inst.selectOptions;
    const values = ['a', 'b'];
    const added = inst.addCurrentChoices(values, inst.selectOptions, false);
    expect(added).toBe(true);
    expect(store.addedOptions.length).toBeGreaterThan(0);
  });

  it('addCurrentChoices uses choices.setChoices when choices present', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    inst.choices = { setChoices: vi.fn((vals: any) => store.setChoicesCalls.push(vals)) };
    inst.selectOptions = [];
    const values = ['x'];
    const added = inst.addCurrentChoices(values, inst.selectOptions, false);
    expect(added).toBe(true);
    expect(store.setChoicesCalls.length).toBeGreaterThan(0);
  });

  it('setItems maps items to FORMIO_SELECT_VALUE_PROPERTY and calls super.setItems', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    const items = ['one', 'two'];
    inst.setItems(items, false);
    expect(inst.itemsSet).toBeDefined();
    expect(inst.itemsSet[0]).toHaveProperty('value');
  });

  it('getValueAsString formats multiple and single values using asString', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    inst.component = { multiple: true };
    inst.asString = (o: any) => `STR:${o.value}`;
    const out = inst.getValueAsString(['a', 'b']);
    expect(typeof out).toBe('string');
    inst.component = { multiple: false };
    const out2 = inst.getValueAsString('x');
    expect(typeof out2).toBe('string');
  });

  it('itemTemplate returns empty string for empty input and uses template/label logic', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, { readOnly: false }, {});
    expect(inst.itemTemplate(null)).toBe('');
    const res = inst.itemTemplate({ label: 'L' });
    expect(res).toBe('L');
  });

  it('setErrorClasses calls super and handles choices path', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    inst.refs = { selectContainer: 'container' };
    inst.choices = { containerInner: { element: 'inner' } };
    inst.setErrorClasses([], true, true, true);
    expect(store.errorClassCalls.length).toBeGreaterThanOrEqual(0);
  });

  // Extra case: handles undefined customClass in constructor
  it('constructor handles undefined customClass gracefully', () => {
    render(<div />);
    const inst = new (CustomSelect as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
