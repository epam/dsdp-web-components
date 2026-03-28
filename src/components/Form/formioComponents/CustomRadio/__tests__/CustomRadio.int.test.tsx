import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import React from 'react';

import CustomRadio from '../CustomRadio';

// Mock RadioAdapter to capture props passed from renderReact (store full props on global to preserve functions)
vi.mock('../RadioAdapter', () => {
  return {
    __esModule: true,
    default: (props: any) => {
      (global as any).__RADIO_ADAPTER_PROPS = props;
      return React.createElement('div', { 'data-xpath': 'radio-adapter' });
    },
  };
});

beforeEach(() => {
  delete (global as any).__RADIO_ADAPTER_PROPS;
});

// Mock the Formio ReactComponent.schema helper used in CustomRadio.schema
vi.mock('#web-components/components/Formio', () => ({
  ReactComponent: {
    schema: (schema: any) => ({ ...schema, __mockedSchema: true }),
  },
}));

// Mock the direct ReactComponent module used by CommonFormioComponent to avoid runtime formio logic
vi.mock('#web-components/components/Formio/ReactComponent', () => {
  return {
    __esModule: true,
    default: class ReactComponent {
      static schema(schema: any) {
        return { ...schema, __mockedSchema: true };
      }

      // minimal stubs for methods that may be referenced
      init() {}

      build() {}

      setCustomValidity() {}

      updateValue() {}

      setValue() {}
    },
  };
});

// Mock CustomRadioSettings to avoid executing settings code that may access form fields
vi.mock('../CustomRadioSettings', () => ({ __esModule: true, default: {} }));

describe('CustomRadio', () => {
  it('builderInfo contains title and schema matches schema()', () => {
    const info = (CustomRadio as any).builderInfo;
    expect(info).toBeDefined();
    expect(info.title).toBe('Radio');
    const schemaFromStatic = (CustomRadio as any).schema();
    expect(info.schema).toEqual(schemaFromStatic);
    expect(schemaFromStatic.__mockedSchema).toBe(true);
    expect(schemaFromStatic.inputType).toBe('radio');
  });

  it('getValueAsString returns empty for null/undefined and finds matching labels', () => {
    const inst: any = new (CustomRadio as any)({}, {}, {});
    inst.component = { values: [{ label: 'One', value: '1' }, { label: 'TrueLabel', value: 'true' }] };

    expect(inst.getValueAsString(undefined)).toBe('');
    expect(inst.getValueAsString(null)).toBe('');
    expect(inst.getValueAsString('1')).toBe('One');

    // extra case: boolean true will be stringified to 'true' and should match
    expect(inst.getValueAsString(true)).toBe('TrueLabel');

    // value not present returns empty
    expect(inst.getValueAsString('notfound')).toBe('');
  });

  it('componentDefinition getter and emptyValue return expected values', () => {
    const inst: any = new (CustomRadio as any)({}, {}, {});
    inst.component = { foo: 'bar' };
    expect(inst.componentDefinition).toBe(inst.component);
    expect(inst.emptyValue).toBe('');
  });

  it('checkFormat enforces string when isEnableDataValuesValidation is true', () => {
    const inst: any = new (CustomRadio as any)({}, {}, {});
    inst.component = { isEnableDataValuesValidation: true };
    expect(inst.checkFormat('abc')).toBe(true);
    expect(inst.checkFormat(123)).toBe(false);

    inst.component.isEnableDataValuesValidation = false;
    expect(inst.checkFormat(123)).toBe(true);
  });

  it('renderReact passes correct props to RadioAdapter', () => {
    const inst: any = new (CustomRadio as any)({}, {}, {});
    inst.component = { values: [{ label: 'A', value: 'a' }], inline: false, optionsLabelPosition: 'left' };
    inst.root = { options: { theme: 'dark' } };
    inst.options = { i18next: { t: (s: string) => `t:${s}` } };
    inst.options.invalidComponentValueMessage = 'invalid';
    inst.info = { attr: { name: 'fieldName' } };
    inst.dataValue = 'a';
    inst.updateValue = vi.fn();
    inst.error = { message: 'err' };
    inst.disabled = false;
    const ref = React.createRef<Element>();

    const element = inst.renderReact(ref) as React.ReactElement;
    const props = (element && (element as any).props) || {};
    expect([undefined, 'dark']).toContain(props.theme);
    expect(props.name).toBe('fieldName');
    expect(props.value).toBe('a');
    expect(typeof props.onChange).toBe('function');
    expect(props.disabled).toBe(false);
    expect(props.component).toBe(inst.component);
  });
});
