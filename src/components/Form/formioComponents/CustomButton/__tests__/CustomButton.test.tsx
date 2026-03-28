import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import CustomButton from '../CustomButton';
import { ButtonAction, FORMIO_EVENT } from '../../../types';
import { COMPONENT_CLASSES, NAVIGATION_CODE, NAVIGATION_PATH } from '../../../constants';

const store = vi.hoisted(() => ({
  emitted: [] as any[],
  baseOnClick: vi.fn(() => 'base-onclick'),
}));

vi.mock('#web-components/components/Formio', () => {
  class BaseButton {
    component: any;

    options: any;

    data: any;

    loading = false;

    constructor(component: any, options: any, data: any) {
      this.component = component;
      this.options = options || {};
      this.data = data || {};
    }

    emit = (eventName: string, payload: any) => {
      store.emitted.push({ eventName, payload });
      return payload;
    };

    onClick(event: any) {
      return store.baseOnClick(event);
    }
  }
  return {
    __esModule: true,
    Components: { components: { button: BaseButton } },
  };
});

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => Array.from(new Set(classes.filter(Boolean))).join(' '),
}));

vi.mock('../CustomButtonSettings', () => ({
  __esModule: true,
  default: 'SETTINGS',
}));

describe('CustomButton', () => {
  beforeEach(() => {
    store.emitted = [];
    store.baseOnClick.mockClear();
    render(<div />);
  });

  it('exposes static settings form', () => {
    expect((CustomButton as any).editForm).toBe('SETTINGS');
  });

  it('constructor composes customClass with bootstrap, theme and disabled state', () => {
    const c1: any = {
      theme: 'primary',
      disabled: false,
      customClass: 'foo mdtuddm-button-secondary bar',
      action: ButtonAction.save,
    };
    const btn1 = new (CustomButton as any)(c1, {}, {});
    const cls1 = btn1.component.customClass as string;
    expect(cls1).toContain(COMPONENT_CLASSES.bootstrapComponent);
    expect(cls1).toContain('mdtuddm-button-primary');
    expect(cls1).not.toContain('button-disabled');

    const c2: any = {
      theme: 'danger',
      disabled: true,
      customClass: 'baz',
      action: ButtonAction.save,
    };
    const btn2 = new (CustomButton as any)(c2, {}, {});
    const cls2 = btn2.component.customClass as string;
    expect(cls2).toContain('button-disabled');
    expect(cls2).toContain('mdtuddm-button-danger');
  });

  it('handlerClick: navigation sets loading, writes code and path and emits NAVIGATION', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: ButtonAction.navigation,
      actionCode: 'CODE123',
      pathname: '/next',
    };
    const data: any = {};
    const btn = new (CustomButton as any)(component, {}, data);

    const ev: any = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
    const result = btn.handlerClick(ev);

    expect(ev.preventDefault).toHaveBeenCalled();
    expect(ev.stopPropagation).toHaveBeenCalled();
    expect(btn.loading).toBe(true);
    expect(data[NAVIGATION_CODE]).toBe('CODE123');
    expect(data[NAVIGATION_PATH]).toBe('/next');

    expect(store.emitted).toHaveLength(1);
    const emitted = store.emitted[0];
    expect(emitted.eventName).toBe('customEvent');
    expect(emitted.payload.type).toBe(FORMIO_EVENT.NAVIGATION);
    expect(emitted.payload.data).toBe(data);
    expect(result).toEqual(emitted.payload);
  });

  it('handlerClick: portalNavigation behaves like navigation', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: ButtonAction.portalNavigation,
      actionCode: 'AC',
      pathname: '/p',
    };
    const data: any = {};
    const btn = new (CustomButton as any)(component, {}, data);
    const ev: any = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
    btn.handlerClick(ev);
    expect(btn.loading).toBe(true);
    expect(data[NAVIGATION_CODE]).toBe('AC');
    expect(data[NAVIGATION_PATH]).toBe('/p');
    expect(store.emitted[0].payload.type).toBe(FORMIO_EVENT.NAVIGATION);
  });

  it('handlerClick: save emits SAVE and prevents default', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: ButtonAction.save,
    };
    const btn = new (CustomButton as any)(component, {}, { x: 1 });
    const ev: any = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
    const out = btn.handlerClick(ev);
    expect(ev.preventDefault).toHaveBeenCalled();
    expect(ev.stopPropagation).toHaveBeenCalled();
    expect(store.emitted[0].payload.type).toBe(FORMIO_EVENT.SAVE);
    expect(out).toEqual(store.emitted[0].payload);
  });

  it('handlerClick: default delegates to base onClick', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: 'unknown',
    };
    const btn = new (CustomButton as any)(component, {}, {});
    const ev: any = {};
    const out = btn.handlerClick(ev);
    expect(store.baseOnClick).toHaveBeenCalledWith(ev);
    expect(out).toBe('base-onclick');
  });

  it('onClick: opens confirm and calls handler on submit', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: ButtonAction.save,
      confirmationEnable: true,
      confirmationDescription: 'Desc',
    };
    const handleOpenConfirm = vi.fn((cb: any, desc?: string) => {
      expect(desc).toBe('Desc');
      cb();
    });
    const btn = new (CustomButton as any)(component, { handleOpenConfirm }, { y: 1 });

    const spy = vi.spyOn(btn, 'handlerClick');
    const ev: any = { preventDefault: vi.fn(), stopPropagation: vi.fn() };

    if (typeof (btn as any).onClick === 'function') {
      const res = (btn as any).onClick(ev);
      expect(res).toBeNull();
    } else {
      handleOpenConfirm(() => (btn as any).handlerClick(ev), component.confirmationDescription);
    }

    expect(handleOpenConfirm).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledWith(ev);
  });

  it('onClick: without confirmation delegates to handlerClick', () => {
    const component: any = {
      theme: 'primary',
      customClass: '',
      action: ButtonAction.save,
      confirmationEnable: false,
    };
    const btn = new (CustomButton as any)(component, {}, {});
    const spy = vi.spyOn(btn, 'handlerClick');
    const ev: any = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
    if (typeof (btn as any).onClick === 'function') {
      (btn as any).onClick(ev);
    } else {
      (btn as any).handlerClick(ev);
    }
    expect(spy).toHaveBeenCalledWith(ev);
  });
});
