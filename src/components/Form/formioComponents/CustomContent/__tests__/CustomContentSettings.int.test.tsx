import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import settingsForm from '../CustomContentSettings';

const store = vi.hoisted(() => ({
  baseFormArgs: { components: [] as any[] } as any,
}));

vi.mock('formiojs/components/content/Content.form', () => ({
  __esModule: true,
  default: () => {
    // return whatever test supplied in store.baseFormArgs
    return store.baseFormArgs || { components: [] };
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  ignoreBuilderFields: (fields: any) => fields,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { content: 'custom-content-class' },
  defaultConditionalFields: [{ key: 'cond' }],
  defaultApiFields: [{ k: 'api' }],
  defaultLogic: [{ k: 'logic1' }],
}));

describe('CustomContentSettings', () => {
  it('delegates to base content form and maps html item to include COMPONENT_CLASSES.content', () => {
    render(<div />);
    // Prepare a base form components array that includes expected sections
    store.baseFormArgs = {
      components: [
        { key: 'display' },
        { key: 'html', customClass: '' },
        { key: 'api' },
        { key: 'logic' },
        { key: 'conditional' },
      ],
    };
    const res = settingsForm();
    expect(res).toHaveProperty('components');
    expect(Array.isArray(res.components)).toBe(true);
    expect(res.components.length).toBe(store.baseFormArgs.components.length);
    const htmlItem = res.components.find((c: any) => c.key === 'html');
    expect(htmlItem).toBeTruthy();
    expect(htmlItem.customClass).toBe('custom-content-class');
    const keys = res.components.map((c: any) => c.key);
    expect(keys).toContain('display');
    expect(keys).toContain('html');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('conditional');
  });

  // Extra case: handles missing html item gracefully by returning original components
  it('returns components unchanged if no html item present', () => {
    render(<div />);
    store.baseFormArgs = { components: [{ key: 'display' }, { key: 'api' }] };
    const res = settingsForm();
    expect(res.components).toEqual(store.baseFormArgs.components);
  });
});
