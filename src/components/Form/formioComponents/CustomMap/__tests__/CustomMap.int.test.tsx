import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CustomMap from '../CustomMap';
import settingsForm from '../CustomMapSettings';

const store = vi.hoisted(() => ({
  ajaxCalls: 0,
  lastAjaxArgs: null as any,
  adapterProps: null as any,
  addClassesArgs: [] as string[][],
}));

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  ReactComponent: {
    schema: (s: any) => ({ base: true, ...s }),
  },
}));

vi.mock('../CommonFormioComponent', () => ({
  __esModule: true,
  default: class {
    component: any;

    options: any;

    data: any;

    root: any;

    info: any = { attr: { name: 'mapName' } };

    dataValue: any = 'val';

    error: any = 'err';

    disabled = false;

    id = 'cid';

    updateValue = vi.fn();

    getInvalidComponentValueMessage = 'invalid';

    constructor(component: any, options: any, data: any) {
      this.component = component || {};
      this.options = options || { i18next: 'i18n' };
      this.data = data || {};
      this.root = { options: { theme: 'theme' } };
    }
  },
}));

vi.mock('./MapAdapter', () => ({
  __esModule: true,
  default: (props: any) => {
    store.adapterProps = props;
    return <div data-xpath="map-adapter" />;
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    store.addClassesArgs.push(classes);
    return classes.filter(Boolean).join(' ');
  },
}));

vi.mock('rxjs/ajax', () => ({
  __esModule: true,
  ajax: (args: any) => {
    store.ajaxCalls += 1;
    store.lastAjaxArgs = args;
    return {
      subscribe: (cb: (v: any) => void) => cb({ status: 200, url: args?.url }),
    } as any;
  },
}));

vi.mock('rxjs', () => ({
  __esModule: true,
  of: (value: any) => ({
    subscribe: (cb: (v: any) => void) => cb(value),
  }),
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { map: 'comp-map' },
}));

vi.mock('../../types', () => ({
  __esModule: true,
  FormioComponentName: { map: 'map' },
}));

describe('CustomMap', () => {
  beforeEach(() => {
    store.ajaxCalls = 0;
    store.lastAjaxArgs = null;
    store.adapterProps = null;
    store.addClassesArgs = [];
  });

  it('schema and builderInfo expose correct values', () => {
    render(<div />);
    const schema = (CustomMap as any).schema();
    expect(schema.base).toBe(true);
    expect(schema.type).toBe('map');
    expect(schema.key).toBe('map');

    const info = (CustomMap as any).builderInfo;
    expect(info.title).toBe('Map');
    expect(info.weight).toBe(70);
    expect(info.schema.type).toBe('map');
  });

  it('constructor merges custom classes using addUniqClasses', () => {
    render(<div />);
    const inst = new (CustomMap as any)({ customClass: 'prev' }, {}, {});
    expect(inst.component.customClass).toContain('comp-map');
    expect(inst.component.customClass).toContain('prev');
    expect(store.addClassesArgs.length).toBe(1);
  });

  it('emptyValue and checkFormat depend on singleValue flag', () => {
    render(<div />);
    const single = new (CustomMap as any)({ singleValue: true }, {}, {});
    expect(single.emptyValue).toEqual({});
    expect(single.checkFormat({})).toBe(true);
    expect(single.checkFormat([])).toBe(true);

    const multiple = new (CustomMap as any)({ singleValue: false }, {}, {});
    expect(multiple.emptyValue).toEqual([]);
    expect(multiple.checkFormat([])).toBe(true);
    expect(multiple.checkFormat({})).toBe(false);
  });

  it('loadGeoJSON calls ajax and respects cache when geoJSONMap already has url', () => {
    render(<div />);
    const inst = new (CustomMap as any)({}, {}, {});
    // first path: ajax called
    const obs1 = inst.loadGeoJSON('/u1');
    expect(store.ajaxCalls).toBe(1);
    // subscribe to ensure emission
    obs1.subscribe?.(() => {});

    // cached path: prefill and ensure no ajax
    inst.geoJSONMap['/u2'] = { status: 200, url: '/u2' };
    const obs2 = inst.loadGeoJSON('/u2');
    obs2.subscribe?.((resp: any) => {
      expect(resp.url).toBe('/u2');
    });
    expect(store.ajaxCalls).toBe(1);
  });

  it('exposes renderReact function', () => {
    render(<div />);
    const inst = new (CustomMap as any)({ singleValue: false }, { i18next: 'i18n' }, {});
    expect(typeof inst.renderReact).toBe('function');
  });

  // Extra case: uses real settings file
  it('editForm points to the real settings form', () => {
    render(<div />);
    expect((CustomMap as any).editForm).toBe(settingsForm);
  });
});
