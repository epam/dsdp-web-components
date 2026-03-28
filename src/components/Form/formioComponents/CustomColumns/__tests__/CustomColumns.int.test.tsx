import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { Templates } from 'formiojs';
import { BREAKPOINTS } from '#web-components/types/theme';
import { render } from '#shared/utils/testUtils';

import CustomColumns from '../CustomColumns';
import settingsForm from '../CustomColumnsSettings';

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  Components: {
    components: {
      columns: class {
        static schema() {
          return { base: true };
        }

        static get builderInfo() {
          return { prev: true, preview: true };
        }

        constructor(component: any) {
          (this as any).component = component || {};
          (this as any).root = { id: 'root' };
        }

        checkCondition(row: any) {
          (this as any)._lastRow = row;
          return true;
        }
      },
    },
  },
}));

vi.mock('formiojs', () => ({
  __esModule: true,
  Templates: { current: {} as any },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { columns: 'columns', bootstrapComponent: 'bootstrap' },
}));

vi.mock('#web-components/types/theme', () => ({
  __esModule: true,
  BREAKPOINTS: {
    XS: 'bp-xs',
    MOBILE: 'bp-sm',
    TABLET_S: 'bp-md',
    DESKTOP_S: 'bp-lg',
    DESKTOP_MAX: 'bp-xl',
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => classes.filter(Boolean).join(' '),
  modifySelectRowData: (_component: any, _root: any, row: any) => ({ ...row, _modified: true }),
}));

vi.mock('#web-components/utils/common', () => ({
  __esModule: true,
  getGridClassName: (size: string, width: number) => `grid-${size}-${width}`,
  getGridOffsetClassName: (size: string, offset: number) => `offset-${size}-${offset}`,
}));

describe('CustomColumns', () => {
  it('registers Templates.columns.form and builds markup with classes and offsets', () => {
    render(<div />);
    expect(typeof Templates.current.columns?.form).toBe('function');

    const html = Templates.current.columns.form({
      component: {
        columns: [
          { size: 'bp-md', currentWidth: 6, offset: 0 },
          { size: { value: 'bp-lg' }, currentWidth: 6, offset: 2 },
        ],
      },
      columnKey: 'col',
      columnComponents: ['<div>A</div>', '<div>B</div>'],
    });

    expect(html).toContain('MuiGrid-item');
    expect(html).toContain('grid-bp-md-6');
    expect(html).toContain('offset-bp-md-0');
    expect(html).toContain('grid-bp-lg-6');
    expect(html).toContain('offset-bp-lg-2');
    expect(html).toContain('<div>A</div>');
    expect(html).toContain('<div>B</div>');
  });

  it('constructor maps deprecated breakpoints, appends classes, and checkCondition modifies row', () => {
    render(<div />);
    const comp = {
      customClass: 'existing',
      columns: [
        { size: 'md', currentWidth: 12, offset: 1 }, // deprecated
        { size: 'free', currentWidth: 6, offset: 0 },
      ],
    } as any;

    const instance = new (CustomColumns as any)(comp, {}, {});
    expect(instance.component.customClass).toContain('columns');
    expect(instance.component.customClass).toContain('bootstrap');
    expect(instance.component.customClass).toContain('existing');
    expect(instance.component.customClass).toContain('MuiGrid-container MuiGrid-spacing-xs-4');

    expect(instance.component.columns[0].size).toBe(BREAKPOINTS.TABLET_S);
    expect(instance.component.columns[1].size).toBe('free');

    const result = instance.checkCondition({ row: 1 }, { data: 1 });
    expect(result).toBe(true);
    expect(instance._lastRow).toHaveProperty('_modified', true);
  });

  it('schema returns defaults with TABLET_S sizes and builderInfo overrides preview=false', () => {
    render(<div />);
    const schema = (CustomColumns as any).schema();
    expect(schema.base).toBe(true);
    expect(schema.columns).toHaveLength(2);
    expect(schema.columns[0].size).toBe(BREAKPOINTS.TABLET_S);
    expect(schema.columns[1].size).toBe(BREAKPOINTS.TABLET_S);

    const { builderInfo } = CustomColumns as any;
    expect(builderInfo.prev).toBe(true);
    expect(builderInfo.preview).toBe(false);
  });

  // Extra case: uses real settings file
  it('exposes real settings form via static editForm', () => {
    render(<div />);
    expect((CustomColumns as any).editForm).toBe(settingsForm);
  });
});
