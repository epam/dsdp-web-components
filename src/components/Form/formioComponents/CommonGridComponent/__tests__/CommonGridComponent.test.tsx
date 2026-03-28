import React, { ReactElement } from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CommonGridComponent from '../CommonGridComponent';

import { FormioComponentName } from '../../../types';

const store = vi.hoisted(() => ({
  interpolateSpy: vi.fn((tpl: string, ctx: any) => tpl.replace(/\{\{item\.label\}\}/g, String(ctx.item?.label ?? ''))),
  sanitizeSpy: vi.fn((s: any) => s),
  tSpy: vi.fn((s: any) => `T:${s}`),
  i18nSpy: vi.fn((s: any) => `I:${s}`),
}));

class GridComponent extends CommonGridComponent {
  get emptyValue(): unknown {
    return undefined;
  }

  renderReact = () => '' as unknown as ReactElement;
}

vi.mock('#web-components/components/Form/formioComponents/CommonFormioComponent', () => {
  class Base {
    i18next: any;

    constructor() {
      this.i18next = { t: (k: any) => store.i18nSpy(k) };
    }

    t(k: any) { return store.tSpy(k); }

    sanitize(v: any) { return store.sanitizeSpy(v); }

    interpolate(tpl: string, ctx: any) { return store.interpolateSpy(tpl, ctx); }
  }
  return { __esModule: true, default: Base };
});

vi.mock('formiojs/utils/utils', () => ({
  __esModule: true,
  currentTimezone: () => 'TZ',
  momentDate: (value: any, _f: any, _tz: any) => ({ format: (fmt: string) => `MD:${fmt}:${value}` }),
  convertFormatToMoment: (fmt: string) => `CF:${fmt}`,
}));

class Grid extends CommonGridComponent {}

describe('CommonGridComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    render(<div />);
  });

  it('selectItemTemplate handles empty, string, object without template, and template rendering', () => {
    const g = new Grid({}, {}, {}) as any;

    expect(g.selectItemTemplate('', { template: '' } as any)).toBe('');
    expect(g.selectItemTemplate('hello', { template: '' } as any)).toBe('T:hello');

    expect(g.selectItemTemplate({ label: 'Lbl' }, { template: '' } as any)).toBe('T:Lbl');
    expect(g.selectItemTemplate({ label: 7 }, { template: '' } as any)).toBe(7);

    const tpl = '<span>{{item.label}}</span>';
    const selectComp = { template: tpl } as any;
    const res = g.selectItemTemplate({ label: 'X' }, selectComp);
    expect(store.interpolateSpy).toHaveBeenCalledWith(tpl, { item: { label: 'X' } });
    expect(store.sanitizeSpy).toHaveBeenCalled();
    expect(res).toBe('T:X');

    store.tSpy.mockImplementationOnce((s) => (s === 'EMPTY' ? '' as any : `T:${s}`));
    expect(g.selectItemTemplate({ label: 'EMPTY' }, selectComp)).toBe('');
  });

  it('dateTimeValueConverter returns blank for empty, formatted for valid, and i18n for invalid', () => {
    const g = new Grid({}, {}, {}) as any;
    expect(g.dateTimeValueConverter('', { format: 'yyyy' } as any)).toBe('');
    const ok = g.dateTimeValueConverter('2024-01-02T10:20:30.000', { format: 'yyyy-MM-dd' } as any);
    expect(ok).toBe('2024-01-02');
    const bad = g.dateTimeValueConverter('not-a-date', { format: 'yyyy' } as any);
    expect(bad).toContain('T:customFormioComponents');
    expect(bad).toContain('invalidDate');
  });

  it('checkboxValueConverter returns i18n true/false keys', () => {
    const g = new Grid({}, {}, {}) as any;
    const tRes = g.checkboxValueConverter(true) as string;
    expect(tRes).toContain('I:customFormioComponents');
    expect(tRes).toContain('checkbox');
    expect(tRes).toContain('optionTrue');

    const fRes = g.checkboxValueConverter(false) as string;
    expect(fRes).toContain('I:customFormioComponents');
    expect(fRes).toContain('checkbox');
    expect(fRes).toContain('optionFalse');
  });

  it('numberValueConverter formats numbers according to component options', () => {
    const g = new Grid({}, {}, {}) as any;
    const comp = { delimiter: true, decimalLimit: 2, requireDecimal: true } as any;
    const val = 12345.6;
    const expected = (val as number)
      .toLocaleString('uk-UA', {
        useGrouping: true,
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
      });
    expect(g.numberValueConverter(val, comp)).toBe(expected);
  });

  it('radioValueConverter finds matching option or returns empty', () => {
    const g = new Grid({}, {}, {}) as any;
    const comp = { values: [{ value: '1', label: 'Yes' }, { value: '2', label: 'No' }] } as any;
    expect(g.radioValueConverter(null, comp)).toBe('');
    expect(g.radioValueConverter(1, comp)).toBe('Yes');
    expect(g.radioValueConverter('3', comp)).toBe('');
  });

  it('selectValueConverter uses selectItemTemplate and joins for multiple', () => {
    const g = new Grid({}, {}, {}) as any;
    const spy = vi.spyOn(g, 'selectItemTemplate').mockImplementation((x: any) => `S:${x.label || x}`);
    const compM = { multiple: true } as any;
    const out = g.selectValueConverter([{ label: 'A' }, { label: 'B' }], compM);
    expect(out).toBe('S:A, S:B');
    const compS = { multiple: false } as any;
    expect(g.selectValueConverter({ label: 'C' }, compS)).toBe('S:C');
    spy.mockRestore();
  });

  it('dayValueConverter returns the value', () => {
    const g = new Grid({}, {}, {}) as any;
    const obj = { a: 1 };
    expect(g.dayValueConverter(obj)).toBe(obj);
  });

  it('legacyDateTimeConverter converts using formio utils', () => {
    const g = new Grid({}, {}, {}) as any;
    const comp = { format: 'YYYY-MM-DD' } as any;
    const res = g.legacyDateTimeConverter('2020-01-01', comp);
    expect(res).toBe('MD:CF:YYYY-MM-DD:2020-01-01');
    expect(g.legacyDateTimeConverter('', comp)).toBe('');
  });

  it('legacyFileConverter returns names from array or object', () => {
    const g = new Grid({}, {}, {}) as any;
    expect(g.legacyFileConverter([{ originalName: 'a' }, { originalName: 'b' }])).toBe('a, b');
    expect(g.legacyFileConverter({ originalName: 'x' })).toBe('x');
    expect(g.legacyFileConverter({})).toBe('');
  });

  it('prepareGridDisplayValue uses converter map, null to empty, else returns value', () => {
    const g = new Grid({}, {}, {}) as any;
    const num = 12.3;
    const compNum = {
      type: 'numberLatest', delimiter: true, decimalLimit: 1, requireDecimal: false,
    } as any;
    const expected = (num as number)
      .toLocaleString('uk-UA', {
        useGrouping: true,
        maximumFractionDigits: 1,
        minimumFractionDigits: undefined as any,
      });
    expect(g.prepareGridDisplayValue(num, compNum)).toBe(expected);

    expect(g.prepareGridDisplayValue(['x', 'y'], { type: 'unknown' } as any)).toBe('x, y');
    const obj = { z: 1 };
    expect(g.prepareGridDisplayValue(obj, { type: 'unknown' } as any)).toBe(JSON.stringify(obj));
    expect(g.prepareGridDisplayValue(null, { type: 'unknown' } as any)).toBe('');
    expect(g.prepareGridDisplayValue('raw', { type: 'unknown' } as any)).toBe('raw');
  });

  it('checkFormat validates arrays', () => {
    const g = new Grid({}, {}, {}) as any;
    expect(g.checkFormat([])).toBe(true);
    expect(g.checkFormat({})).toBe(false);
  });

  describe('prepareGridDisplayValue', () => {
    describe('no converter', () => {
      it('should return value if component type not supported', () => {
        const gridComponent = new GridComponent({}, {}, {});
        expect(gridComponent.prepareGridDisplayValue('test', { type: 'unknown' } as any)).toEqual('test');
      });
    });

    describe('datetimeLatest', () => {
      it('should return value for datetime in correct format', () => {
        const gridComponent = new GridComponent({}, {}, {});
        expect(gridComponent.prepareGridDisplayValue(
          '2022-03-02',
          { type: FormioComponentName.datetimeLatest, format: 'dd-MM-yyyy' } as any,
        )).toEqual('02-03-2022');
      });
    });

    describe('selectLatest', () => {
      it('should return value for select', () => {
        const gridComponent = new GridComponent({}, {}, {});
        gridComponent.t = (text: string) => text;
        expect(gridComponent.prepareGridDisplayValue(
          { value: 'value', label: 'label' },
          { type: FormioComponentName.selectLatest, template: '{{item.label}}' } as any,
        )).toEqual('label');
      });
    });

    describe('radioLatest', () => {
      it('should return value for selected radio option', () => {
        const gridComponent = new GridComponent({}, {}, {});
        expect(gridComponent.prepareGridDisplayValue(
          'value',
          { type: FormioComponentName.radioLatest, values: [{ value: 'value', label: 'label' }] } as any,
        )).toEqual('label');
      });
    });
  });
});
