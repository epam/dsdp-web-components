import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import DataImport from '../DataImport';

import DataImportSettings from '../DataImportSettings';

vi.mock('../CustomFormioFile', () => {
  class MockCustomFormioFile {
    component: any;

    options: any;

    data: any;

    root: any;

    constructor(component?: any, options?: any, data?: any) {
      this.component = component || {};
      this.options = options || {};
      this.data = data || {};
      this.root = { options: {} };
    }

    static schema(s: any) {
      return { mockedBase: true, ...s };
    }
  }
  return { __esModule: true, default: MockCustomFormioFile };
});

describe('DataImport', () => {
  it('exposes schema and builderInfo correctly and defaultSchema returns schema', () => {
    render(<div />);
    const schema = (DataImport as any).schema();
    expect(schema.type).toBe('dataImport');
    expect(schema.label).toBe('Data Import');
    expect(schema.key).toBe('dataImport');

    const info = (DataImport as any).builderInfo;
    expect(info.title).toBe('Data Import');
    expect(info.icon).toBe('file');
    expect(info.group).toBe('basic');
    expect(info.weight).toBe(100);
    expect(info.schema.type).toBe('dataImport');

    const inst = new (DataImport as any)({}, {}, {});
    expect(inst.defaultSchema).toEqual((DataImport as any).schema());
  });

  it('uses the real settings file for editForm', () => {
    render(<div />);
    expect((DataImport as any).editForm).toBe(DataImportSettings);
    const cfg = (DataImport as any).editForm();
    expect(cfg).toBeTruthy();
  });
});
