import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomCheckboxSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
}));

vi.mock('formiojs/components/checkbox/Checkbox.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: any) => fields,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  defaultConditionalFields: [{ key: 'cond' }],
  defaultDataFields: [{ key: 'dataField' }],
  defaultValidationFields: [{ key: 'valField' }],
  tableSettingsTab: { key: 'tableTab' },
  defaultApiFields: [{ k: 'api' }],
  defaultLogic: [{ key: 'logic1' }],
  dataValuesValidation: { key: 'dataValuesValidation' },
}));

describe('CustomCheckboxSettings', () => {
  it('builds settings form with expected top-level sections', () => {
    render(<div />);
    const res = settingsForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(Array.isArray(store.baseFormArgs)).toBe(true);
    const keys = store.baseFormArgs.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');
    expect(keys).toContain('tableTab');
  });

  it('data section contains defaultDataFields and dataValuesValidation', () => {
    render(<div />);
    settingsForm();
    const dataSection = store.baseFormArgs.find((s: any) => s.key === 'data');
    expect(dataSection).toBeTruthy();
    const componentKeys = (dataSection.components || []).map((c: any) => c.key || c.type || '');
    expect(componentKeys).toContain('dataField');
    const hasValidation = (dataSection.components || [])
      .some((c: any) => JSON.stringify(c).includes('dataValuesValidation') || c.key === 'dataValuesValidation');
    expect(hasValidation).toBe(true);
  });
});
