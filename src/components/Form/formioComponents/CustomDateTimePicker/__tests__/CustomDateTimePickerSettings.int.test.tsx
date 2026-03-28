import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomDateTimePickerSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  logicTableHtml: null as any,
}));

vi.mock('formiojs/components/datetime/DateTime.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    // Store as an object with components like the real form builder does
    store.baseFormArgs = { components: schema || [] };
    return store.baseFormArgs;
  },
}));

vi.mock('formiojs/components/_classes/component/editForm/utils', () => ({
  __esModule: true,
  default: {
    logicVariablesTable: (html: string) => {
      store.logicTableHtml = html;
      return { key: 'logicVars' };
    },
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: any) => {
    // convert a list of keys to placeholder component objects with those keys
    if (Array.isArray(fields)) {
      return fields.map((k) => ({ key: k }));
    }
    return fields;
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  defaultConditionalFields: [{ key: 'cond' }],
  defaultValidationFields: [{ key: 'val' }],
  defaultDataFields: [{ key: 'data' }],
  tableSettingsTab: { key: 'tableTab' },
  defaultApiFields: [{ k: 'api' }],
  defaultLogic: [{ k: 'logic1' }],
  dataValuesValidation: { k: 'dv' },
}));

describe('CustomDateTimePickerSettings', () => {
  it('produces expected top-level sections and includes date/time/data sections', () => {
    render(<div />);
    const res = settingsForm();
    // our mock returns the base form object directly
    expect(res).toEqual(store.baseFormArgs);
    expect(Array.isArray(store.baseFormArgs.components)).toBe(true);
    const keys = store.baseFormArgs.components.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('date');
    expect(keys).toContain('time');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');
  });

  it('date section contains enableDate and disable function panel', () => {
    render(<div />);
    settingsForm();
    const dateSection = store.baseFormArgs.components.find((s: any) => s.key === 'date');
    expect(dateSection).toBeTruthy();
    const compKeys = (dateSection.components || []).map((c: any) => c.key || c.type || '');
    expect(compKeys).toContain('enableDate');
    const panel = (dateSection.components || []).find((c: any) => c.key === 'panel-disable-function');
    expect(panel).toBeTruthy();
    const panelCompKeys = (panel.components || []).map((c: any) => c.key || c.type || '');
    expect(panelCompKeys).toContain('datePicker.disableFunction');
    expect(store.logicTableHtml).toContain('date');
  });
});
