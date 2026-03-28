import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CodeSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  logicTableCalledWith: null as any,
}));

vi.mock('formiojs/components/hidden/Hidden.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('formiojs/components/_classes/component/editForm/utils', () => ({
  __esModule: true,
  default: {
    logicVariablesTable: (html: string) => {
      store.logicTableCalledWith = html;
      return { key: 'logicVars' };
    },
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: any) => fields,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  languageFunctionsDefinition: '<tr><th>fn</th><td>desc</td></tr>',
  defaultConditionalFields: [{ key: 'cond' }],
  defaultDataFields: [{ key: 'dataField' }],
  defaultValidationFields: [{ key: 'valField' }],
  tableSettingsTab: { key: 'tableTab' },
  defaultApiFields: [{ k: 'api' }],
  defaultLogic: [{ k: 'logic1' }],
  dataValuesValidation: { k: 'dv' },
}));

describe('CodeSettings', () => {
  it('builds settings form with expected sections', () => {
    render(<div />);
    const res = settingsForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(Array.isArray(store.baseFormArgs)).toBe(true);
    const keys = store.baseFormArgs.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('conditional');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
  });

  it('api section contains code textarea and logic variables table entry', () => {
    render(<div />);
    settingsForm();
    const apiSection = store.baseFormArgs.find((s: any) => s.key === 'api');
    expect(apiSection).toBeTruthy();
    const keys = (apiSection.components || []).map((c: any) => c.key || c.type);
    expect(keys).toContain('code');
    expect(store.logicTableCalledWith).toContain('setValue');
    const codeComp = (apiSection.components || []).find((c: any) => c.key === 'code');
    expect(codeComp).toBeTruthy();
    expect(codeComp?.editor).toBe('ace');
    expect(codeComp?.as).toBe('javascript');
    expect(codeComp?.dataXpath).toBe('jsCodeEditor');
  });

  // Extra case: logicVariablesTable was invoked and includes languageFunctionsDefinition
  it('includes language functions definition in logicVariablesTable content', () => {
    render(<div />);
    settingsForm();
    expect(store.logicTableCalledWith).toContain('setValue');
    expect(store.logicTableCalledWith).toContain('getComponent');
  });
});
