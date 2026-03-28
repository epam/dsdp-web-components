import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomButtonSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
}));

vi.mock('formiojs/components/button/Button.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('#web-components/components/Form/types', () => ({
  __esModule: true,
  ButtonAction: {
    submit: 'submit',
    custom: 'custom',
    navigation: 'navigation',
    portalNavigation: 'portalNavigation',
    save: 'save',
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  defaultConditionalFields: [{ k: 'cond1' }],
  defaultApiFields: [{ k: 'api1' }],
}));

vi.mock('#web-components/components/Form/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: any) => fields,
}));

describe('CustomButtonSettings', () => {
  it('produces expected top-level sections and passes through to base form', () => {
    render(<div />);
    const res = settingsForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(Array.isArray(store.baseFormArgs)).toBe(true);
    const keys = store.baseFormArgs.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('conditional');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('confirmation');
  });

  it('display section contains action select with defined ButtonAction values', () => {
    render(<div />);
    settingsForm();
    const display = store.baseFormArgs.find((s: any) => s.key === 'display');
    expect(display).toBeTruthy();
    const actionComp = (display.components || []).find((c: any) => c.key === 'action');
    expect(actionComp).toBeTruthy();
    const values = actionComp.data?.values || [];
    const valueNames = values.map((v: any) => v.value);
    expect(valueNames).toContain('submit');
    expect(valueNames).toContain('custom');
    expect(valueNames).toContain('navigation');
    expect(valueNames).toContain('portalNavigation');
    expect(valueNames).toContain('save');
  });
});
