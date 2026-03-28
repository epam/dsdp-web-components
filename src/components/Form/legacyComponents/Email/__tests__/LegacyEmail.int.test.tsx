import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import EmailLegacy from '../LegacyEmail';

const store = vi.hoisted(() => ({
  baseFormArgs: null as any,
  addCalls: [] as string[][],
  superCheckCalled: false,
  setValidityArgs: null as any,
}));

vi.mock('#web-components/components/Formio', () => {
  class MockEmail {
    component: any;

    options: any;

    data: any;

    key = 'email';

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
    }

    static schema(s: any) {
      return { mocked: true, ...s };
    }

    static builderInfo = { title: 'MockEmail' };

    checkComponentValidity(..._args: any[]) {
      store.superCheckCalled = true;
      return true;
    }

    t(s: string) { return `t:${s}`; }

    errorMessage(code: string) { return code; }
  }
  return { __esModule: true, Components: { components: { email: MockEmail } } };
});

vi.mock('#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent', () => ({
  __esModule: true,
  withLegacyComponent: (Base: any) => Base,
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    store.addCalls.push(classes);
    return classes.filter(Boolean).join(' ');
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { bootstrapComponent: 'bootstrap' },
  defaultApiFields: [{ k: 'api' }],
}));

vi.mock('formiojs/components/email/Email.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseFormArgs = schema;
    return { passed: schema };
  },
}));

describe('EmailLegacy', () => {
  beforeEach(() => {
    store.baseFormArgs = null;
    store.addCalls = [];
    store.superCheckCalled = false;
    store.setValidityArgs = null;
  });

  it('schema and builderInfo are present and defaultSchema works', () => {
    render(<div />);
    const schema = (EmailLegacy as any).schema();
    expect(schema.mocked).toBe(true);
    const key = String(schema.key || '').toLowerCase();
    expect(key).toContain('legacy');
    expect(key).toMatch(/email/);
    const info = (EmailLegacy as any).builderInfo;
    expect(info.schema).toStrictEqual((EmailLegacy as any).schema());
    expect(info.title).toBeDefined();
  });

  it('editForm delegates to base email form and returns config', () => {
    render(<div />);
    expect((EmailLegacy as any).editForm).toBeDefined();
    const res = (EmailLegacy as any).editForm();
    expect(res).toEqual({ passed: store.baseFormArgs });
    expect(store.baseFormArgs[0]?.key).toBe('api');
    expect(store.baseFormArgs[0]?.components).toBeDefined();
  });

  it('constructor merges bootstrap class into component.customClass', () => {
    render(<div />);
    const inst = new (EmailLegacy as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('bootstrap');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addCalls.length).toBeGreaterThan(0);
  });

  it('checkMailBlackList returns true for blacklisted host and false otherwise', () => {
    render(<div />);
    const inst = new (EmailLegacy as any)({}, { blackList: ['blocked.com'] }, {});
    expect(inst.checkMailBlackList('user@blocked.com')).toBe(true);
    expect(inst.checkMailBlackList('user@ok.com')).toBe(false);
    expect(inst.checkMailBlackList('no-at-sign')).toBe(false);
  });

  it('checkComponentValidity sets validity and returns false for blacklisted email', () => {
    render(<div />);
    const inst = new (EmailLegacy as any)({}, { blackList: ['blocked.com'] }, {});
    inst.setComponentValidity = (args: any, dirty: any) => { store.setValidityArgs = { args, dirty }; };
    inst.key = 'email';
    const ok = inst.checkComponentValidity({ email: 'a@blocked.com' }, true, {});
    expect(ok).toBe(false);
    expect(store.setValidityArgs).toBeTruthy();
    const recorded = store.setValidityArgs.args;
    let msg: any;
    if (Array.isArray(recorded)) {
      const first = recorded[0];
      if (Array.isArray(first)) msg = first[0]?.message;
      else msg = first?.message;
    } else if (recorded && typeof recorded === 'object') {
      msg = recorded.message || recorded[0]?.message;
    }
    expect(msg).toBe('t:blacklist_email');
  });

  it('checkComponentValidity delegates to super for allowed emails', () => {
    render(<div />);
    const inst = new (EmailLegacy as any)({}, { blackList: ['blocked.com'] }, {});
    inst.key = 'email';
    const ok = inst.checkComponentValidity({ email: 'a@ok.com' }, true, {});
    expect(ok).toBe(true);
    expect(store.superCheckCalled).toBe(true);
  });

  // Extra case: handles undefined customClass gracefully
  it('handles undefined customClass by returning a string', () => {
    render(<div />);
    const inst = new (EmailLegacy as any)({}, {}, {});
    expect(typeof inst.component.customClass).toBe('string');
  });
});
