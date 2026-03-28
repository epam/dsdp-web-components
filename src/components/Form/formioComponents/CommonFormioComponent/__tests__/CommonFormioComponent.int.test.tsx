import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CommonFormioComponent from '../CommonFormioComponent';

const store = vi.hoisted(() => ({
  mockRoot: {
    render: vi.fn(),
    unmount: vi.fn(),
  },
  delaySpy: vi.fn((cb: any) => {
    cb();
    return null;
  }),
  modifySpy: vi.fn((_c: any, _r: any, row: any) => row),
  checkRefreshSpy: vi.fn(() => 'checked'),
  renderLabelSpy: vi.fn((ctx: any) => `label:${ctx.labelComponent}`),
}));

vi.mock('react-dom', () => ({
  __esModule: true,
  flushSync: (cb: any) => cb(),
}));

vi.mock('react-dom/client', () => ({
  __esModule: true,
  createRoot: vi.fn(() => store.mockRoot),
}));

vi.mock('#web-components/components/Formio/ReactComponent', () => {
  class RC {
    static schema(ext: any) { return { base: true, ...ext }; }

    id = 'base';

    refs: Record<string, any> = {};

    reactInstance: any = null;

    options: any = {};

    component: any = {};

    root: any = { triggerChange: vi.fn(), focusedComponent: {}, pendingBlur: null };

    rootValue: any = { rv: 1 };

    t(key: string) { return key; }

    emit = vi.fn();

    validate = vi.fn(() => true);

    constructor(component?: any, options?: any, _data?: any) {
      this.component = component || {};
      this.options = options || {};
    }

    checkValidity() { return true; }

    setCustomValidity() { (this as any).error = { message: 'new' }; return 'ret'; }

    updateValue(_v: any, flags: any) { return { called: 'updateValue', flags }; }

    setValue(_v: any, flags: any) { return { called: 'setValue', flags }; }

    init() { return 'inited'; }

    checkCondition(_r: any, _d: any) { return 'cc'; }

    shouldSkipValidation(_d: any, _dirty: any, _r: any) { return false; }

    evalContext(additional: any) { return additional; }

    renderTemplate(name: string, data: unknown, modeOption: unknown[]) { return { name, data, modeOption }; }

    build = vi.fn();

    rebuild = vi.fn();
  }
  return { __esModule: true, default: RC };
});

vi.mock('formiojs/utils/utils', () => ({
  __esModule: true,
  delay: store.delaySpy,
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  INITIAL_DATA_KEY: 'INIT_DATA',
  NAVIGATION_CODE: 'NAV',
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  modifySelectRowData: (...args: any[]) => store.modifySpy(...args),
  checkRefresh(this: any, ...args: any[]) { return store.checkRefreshSpy.apply(this, args as any); },
}));

vi.mock('#web-components/components/Form/utils', () => ({
  __esModule: true,
  renderLabelTemplate(this: any) { return store.renderLabelSpy(this); },
}));

class TestComp extends CommonFormioComponent {
  renderReact = (_ref: any) => <div data-xpath="rc">ok</div>;

  get emptyValue() { return null; }

  checkFormat() { return true; }
}

describe('CommonFormioComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    render(<div />);
  });

  it('schema merges with base schema', () => {
    const sch = (CommonFormioComponent as any).schema();
    expect(sch.base).toBe(true);
    expect(sch.label).toBe('Default Label');
  });

  it('attachReact mounts and detachReact unmounts', async () => {
    const el = document.createElement('div');
    const inst = new TestComp({}, {}, {});
    inst.attachReact(el, vi.fn());
    expect((await import('react-dom/client')).createRoot).toHaveBeenCalledWith(el);
    expect((store as any).mockRoot.render).toHaveBeenCalled();
    expect(inst.reactRoot).toBe((store as any).mockRoot as any);
    inst.reactInstance = {};
    inst.detachReact(el);
    expect((store as any).mockRoot.unmount).toHaveBeenCalled();
    expect(inst.reactInstance).toBeNull();
  });

  it('getInvalidComponentValueMessage prefers options value', () => {
    const withOpt = new TestComp({}, { invalidComponentValueMessage: 'msg' }, {});
    expect((withOpt as any).getInvalidComponentValueMessage).toBe('msg');
    const noOpt = new TestComp({}, {}, {});
    expect((noOpt as any).getInvalidComponentValueMessage).toBe('invalidComponentValue');
  });

  it('setCustomValidity triggers reactInstance.setState on message change', () => {
    const inst = new TestComp({}, {}, {});
    inst.reactInstance = { setState: vi.fn(), forceUpdate: vi.fn() };
    (inst as any).error = { message: 'old' };
    const res = inst.setCustomValidity([], true, {});
    expect(res).toBe('ret');
    expect(inst.reactInstance.setState).toHaveBeenCalledWith({ error: { message: 'new' } });
  });

  it('updateValue merges modified flag', () => {
    const inst = new TestComp({}, {}, {});
    const res = inst.updateValue(1, { from: 'x' } as any);
    expect(res).toMatchObject({ called: 'updateValue', flags: { from: 'x', modified: true } });
  });

  it('setValue calls base setValue and updateValue when not fromSubmission', async () => {
    const inst = new TestComp({}, {}, {});
    const Base = (await import('#web-components/components/Formio/ReactComponent')).default as any;
    const setValueSpy = vi.spyOn(Base.prototype, 'setValue');
    const updateValueSpy = vi.spyOn(Base.prototype, 'updateValue');
    inst.setValue(2, {});
    expect(setValueSpy).toHaveBeenCalled();
    expect(updateValueSpy).toHaveBeenCalled();
    updateValueSpy.mockClear();
    inst.setValue(3, { fromSubmission: true });
    expect(updateValueSpy).not.toHaveBeenCalled();
  });

  it('rerender and refresh force update when react ref exists', () => {
    const inst = new TestComp({}, {}, {});
    inst.id = 'id1' as any;
    inst.refs = { 'react-id1': {} } as any;
    inst.reactInstance = { forceUpdate: vi.fn() };
    inst.rerender();
    expect(inst.reactInstance.forceUpdate).toHaveBeenCalled();
    vi.spyOn(inst, 'rerender');
    inst.refresh();
    expect(inst.rerender).toHaveBeenCalled();
  });

  it('init proxies to base init', () => {
    const inst = new TestComp({}, {}, {});
    expect(inst.init()).toBe('inited');
  });

  it('handleOnBlure emits and triggers change when validateOn is blur', () => {
    const inst = new TestComp({}, {}, {});
    inst.component = { validateOn: 'blur' };
    const trigger = vi.spyOn(inst.root, 'triggerChange');
    inst.handleOnBlure();
    expect(inst.emit).toHaveBeenCalledWith('blur', inst as any);
    expect(trigger).toHaveBeenCalledWith({ fromBlur: true }, expect.objectContaining({ instance: inst }));
    expect(inst.root.focusedComponent).toBeNull();
    expect(inst.root.pendingBlur).toBeNull();
  });

  it('checkCondition applies modifySelectRowData then calls base', async () => {
    const inst = new TestComp({}, {}, {});
    const Base = (await import('#web-components/components/Formio/ReactComponent')).default as any;
    const ccSpy = vi.spyOn(Base.prototype, 'checkCondition').mockReturnValue('ok' as any);
    const row = { a: 1 };
    const res = inst.checkCondition(row as any, {} as any);
    expect((store as any).modifySpy).toHaveBeenCalledWith(inst.component, inst.root, row);
    expect(ccSpy).toHaveBeenCalled();
    expect(res).toBe('ok');
  });

  it('shouldSkipValidation honors NAV flag and base otherwise', async () => {
    const inst = new TestComp({}, {}, {});
    expect(inst.shouldSkipValidation({ NAV: true } as any, true, {} as any)).toBe(true);
    const Base = (await import('#web-components/components/Formio/ReactComponent')).default as any;
    vi.spyOn(Base.prototype, 'shouldSkipValidation').mockReturnValueOnce(false).mockReturnValueOnce(true);
    expect(inst.shouldSkipValidation({} as any, true, {} as any)).toBe(false);
    expect(inst.shouldSkipValidation({} as any, true, {} as any)).toBe(true);
  });

  it('checkRefresh proxies to util with this', () => {
    const inst = new TestComp({}, {}, {});
    const res = inst.checkRefresh('r' as any, {} as any, {} as any);
    expect(res).toBe('checked');
  });

  it('evalContext merges initial data and rootValue', () => {
    const inst = new TestComp({}, { INIT_DATA: { a: 1 } }, {});
    const ctx = inst.evalContext({ x: 1 } as any);
    expect(ctx).toMatchObject({ x: 1, data: { a: 1, rv: 1 } });
  });

  it('renderTemplate uses renderLabelTemplate for span label and base otherwise', () => {
    const inst = new TestComp({}, {}, {});
    inst.labelComponent = 'span';
    const lbl = inst.renderTemplate('label', {} as any, [] as any);
    expect(lbl).toBe('label:span');
    inst.labelComponent = 'label';
    const other = inst.renderTemplate('input', { k: 1 } as any, ['m'] as any);
    expect(other).toEqual({ name: 'input', data: { k: 1 }, modeOption: ['m'] });
  });
});
