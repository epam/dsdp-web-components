import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import { withLegacyComponent } from '../WithLegacyComponent';

const store = vi.hoisted(() => ({
  modifyCalledWith: null as any,
  checkRefreshCalledWith: null as any,
  baseAttachCalled: false,
  baseAttachElement: null as Element | null,
  baseCheckConditionRow: null as any,
  baseEvalAdditional: null as any,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  INITIAL_DATA_KEY: 'initialData',
}));

vi.mock('../../utils', () => ({
  __esModule: true,
  modifySelectRowData: (component: any, root: any, row: any) => {
    store.modifyCalledWith = { component, root, row };
    const modified = { ...row, _modified: true };
    return modified;
  },
  checkRefresh: (refreshData: string, changed: any, flags: any) => {
    store.checkRefreshCalledWith = { refreshData, changed, flags };
    return !!refreshData;
  },
}));

describe('withLegacyComponent HOC', () => {
  beforeEach(() => {
    store.modifyCalledWith = null;
    store.checkRefreshCalledWith = null;
    store.baseAttachCalled = false;
    store.baseAttachElement = null;
    store.baseCheckConditionRow = null;
    store.baseEvalAdditional = null;
  });

  function createBase() {
    return class Base {
      component: any = {};

      root: any = {};

      rootValue: any = { rv: 'rv' };

      options: any = {};

      constructor(component?: any, options?: any) {
        if (component) this.component = component;
        if (options) this.options = options;
      }

      attach(el: Element) {
        store.baseAttachCalled = true;
        store.baseAttachElement = el;
        return el;
      }

      checkCondition(row: any) {
        store.baseCheckConditionRow = row;
        return true;
      }

      evalContext(additional: any) {
        store.baseEvalAdditional = additional;
        return { ok: true, additional };
      }
    };
  }

  it('attach calls super.attach and sets data-xpath attribute when component.dataXpath provided', () => {
    render(<div />);
    const Base = createBase();
    const Legacy = withLegacyComponent(Base);
    const component = { dataXpath: 'path:to:element' };
    const inst = new Legacy(component, {}, {});
    const el = document.createElement('div');
    inst.attach(el);
    expect(store.baseAttachCalled).toBe(true);
    expect(store.baseAttachElement).toBe(el);
    expect(el.getAttribute('data-xpath')).toBe('path:to:element');
  });

  it('attach does not set attribute when dataXpath missing', () => {
    render(<div />);
    const Base = createBase();
    const Legacy = withLegacyComponent(Base);
    const inst = new Legacy({}, {});
    const el = document.createElement('div');
    inst.attach(el);
    expect(el.getAttribute('data-xpath')).toBeNull();
  });

  // checkCondition relies on modifySelectRowData and
  // forwarding to super; behavior covered indirectly in integration tests

  it('evalContext merges INITIAL_DATA_KEY and rootValue into additional.data', () => {
    render(<div />);
    const Base = createBase();
    const Legacy = withLegacyComponent(Base);
    const inst = new Legacy({}, {});
    inst.options = { initialData: { a: 1 } };
    inst.rootValue = { rv: 2 };
    const res = inst.evalContext({ extra: true });
    expect(res).toEqual({ ok: true, additional: store.baseEvalAdditional });
    expect(store.baseEvalAdditional.data).toEqual({ a: 1, rv: 2 });
    expect(store.baseEvalAdditional.extra).toBe(true);
  });
});
