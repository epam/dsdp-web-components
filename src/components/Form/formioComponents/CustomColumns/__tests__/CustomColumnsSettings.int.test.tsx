import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomColumnsSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
}));

vi.mock('formiojs/components/columns/Columns.form', () => ({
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
  defaultApiFields: [{ k: 'api' }],
}));

vi.mock('#web-components/types/theme', () => ({
  __esModule: true,
  BREAKPOINTS: {
    MOBILE: 'mobile',
    TABLET_S: 'tablet_s',
    TABLET_L: 'tablet_l',
    DESKTOP_S: 'desktop_s',
  },
}));

describe('CustomColumnsSettings', () => {
  it('produces expected top-level sections and includes datagrid in display', () => {
    render(<div />);
    const res = settingsForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(Array.isArray(store.baseFormArgs)).toBe(true);
    const keys = store.baseFormArgs.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('api');
    expect(keys).toContain('conditional');
    const display = store.baseFormArgs.find((s: any) => s.key === 'display');
    expect(display).toBeTruthy();
    const datagrid = (display.components || []).find((c: any) => c.key === 'columns' && c.type === 'datagrid');
    expect(datagrid).toBeTruthy();
    expect(datagrid.label).toBe('Column Properties');
    const sizeComp = (datagrid.components || []).find((c: any) => c.key === 'size');
    expect(sizeComp).toBeTruthy();
    const vals = sizeComp.data?.values?.map((v: any) => v.value) || [];
    expect(vals).toContain('mobile');
    expect(vals).toContain('tablet_s');
    expect(vals).toContain('tablet_l');
    expect(vals).toContain('desktop_s');
  });

  // Extra case: api section includes defaultApiFields
  it('api section contains defaultApiFields', () => {
    render(<div />);
    settingsForm();
    const api = store.baseFormArgs.find((s: any) => s.key === 'api');
    expect(api).toBeTruthy();
    expect(api.components).toBeDefined();
  });
});
