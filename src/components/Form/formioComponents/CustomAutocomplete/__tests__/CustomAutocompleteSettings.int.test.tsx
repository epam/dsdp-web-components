import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomAutocompleteSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
}));

vi.mock('formiojs/components/select/Select.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: string[] | string) => fields,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  defaultConditionalFields: [{ key: 'cond' }],
  defaultDataFields: [{ key: 'dataField' }],
  defaultValidationFields: [{ key: 'valField' }],
  defaultApiFields: [{ k: 'api' }],
  tableSettingsTab: { key: 'tableTab' },
  defaultLogic: [{ key: 'logic1' }],
  dataValuesValidation: { key: 'dataValuesValidation' },
}));

describe('CustomAutocompleteSettings', () => {
  it('builds settings form with expected top-level sections', () => {
    render(<div />);
    const result = settingsForm();
    expect(result).toEqual({ passed: store.baseArgs });
    expect(Array.isArray(store.baseArgs)).toBe(true);
    const keys = store.baseArgs.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');
    // tableSettingsTab was appended at the end
    const last = store.baseArgs[store.baseArgs.length - 1];
    expect(last).toEqual({ key: 'tableTab' });
  });

  // Extra case: data section contains dataSrc field configuration and custom filter snippet present
  it('data section includes dataSrc and customFilter entries', () => {
    render(<div />);
    settingsForm();
    const dataSection = store.baseArgs.find((s: any) => s.key === 'data');
    expect(dataSection).toBeTruthy();
    const keys = (dataSection.components || []).map((c: any) => c.key || c.type || '');
    expect(keys).toContain('dataSrc');
    // look for customFilter via presence of a component with customFilter
    //  in its properties (javaScriptValue produced c.key)
    const hasCustomFilter = (dataSection.components || [])
      .some((c: any) => JSON.stringify(c).includes('Custom Filter') || c.key === 'customFilter');
    expect(hasCustomFilter).toBe(true);
  });
});
