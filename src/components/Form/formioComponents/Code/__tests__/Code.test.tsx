import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import Code from '../Code';

vi.mock('#web-components/components/Formio', () => {
  class Hidden {
    component: any;

    builderMode = false;

    root: any;

    attachCalled = false;

    constructor(component?: any) {
      this.component = component || {};
    }

    static schema(extend: any = {}) {
      return { baseType: 'hidden', ...extend };
    }

    attach(_el: Element) {
      this.attachCalled = true;
    }

    init() {}

    evaluate(_code: any, _ctx: any) {}
  }
  return {
    __esModule: true,
    Components: { components: { hidden: Hidden } },
  };
});

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { code: 'code-class' },
}));

vi.mock('#web-components/components/Form/types', () => ({
  __esModule: true,
  FormioComponentName: { code: 'code' },
}));

vi.mock('../CodeSettings', () => ({
  __esModule: true,
  default: 'SETTINGS',
}));

describe('Code component', () => {
  beforeEach(() => {
    render(<div />);
    (window as any).location = { ...(window as any).location, search: '?q=1' };
  });

  it('exposes static settings and schema and defaultSchema matches schema', () => {
    expect((Code as any).editForm).toBe('SETTINGS');
    const schema = (Code as any).schema();
    expect(schema).toMatchObject({
      type: 'code',
      label: 'Code',
      key: 'code',
      input: false,
      persistent: false,
    });
    const inst = new (Code as any)();
    expect(inst.defaultSchema).toEqual((Code as any).schema());
  });

  it('attach adds code class and calls base attach', () => {
    const el = document.createElement('div');
    const inst = new (Code as any)();
    inst.attach(el);
    expect(el.classList.contains('code-class')).toBe(true);
    expect(inst.attachCalled).toBe(true);
  });

  it('init runs code after formReady and provides evaluate context', async () => {
    const setValueSpy = vi.fn();
    const getComponentSpy = vi.fn(() => ({ setValue: setValueSpy }));
    const inst = new (Code as any)({ isAllowCodeRunDuringInit: true, code: () => {} });
    inst.root = { formReady: Promise.resolve(), getComponent: getComponentSpy };

    let capturedCtx: any;
    inst.evaluate = vi.fn((_code: any, ctx: any) => {
      capturedCtx = ctx;
    });

    inst.init();
    await Promise.resolve();

    expect(inst.evaluate).toHaveBeenCalledTimes(1);
    expect(capturedCtx.queryParams).toBe('?q=1');

    capturedCtx.getComponent('api');
    expect(getComponentSpy).toHaveBeenCalledWith('api');

    capturedCtx.setValue('api', 123);
    expect(getComponentSpy).toHaveBeenCalledWith('api');
    expect(setValueSpy).toHaveBeenCalledWith(123, { fromSubmission: false });
  });

  it('does not run code in builderMode', async () => {
    // extra case: skip run when in builder mode
    const inst = new (Code as any)({ isAllowCodeRunDuringInit: true, code: () => {} });
    inst.builderMode = true;
    inst.root = { formReady: Promise.resolve(), getComponent: vi.fn() };
    inst.evaluate = vi.fn();
    inst.init();
    await Promise.resolve();
    expect(inst.evaluate).not.toHaveBeenCalled();
  });

  it('builderInfo uses schema', () => {
    const info = (Code as any).builderInfo;
    expect(info.title).toBe('Code');
    expect(info.group).toBe('data');
    expect(info.schema).toEqual((Code as any).schema());
  });
});
