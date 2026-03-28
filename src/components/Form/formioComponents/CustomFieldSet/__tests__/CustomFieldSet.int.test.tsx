import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CustomFieldSet from '../CustomFieldSet';

import settingsForm from '../CustomFieldSetSettings';

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  Components: {
    components: {
      fieldset: class {
        static get builderInfo() {
          return { preview: true };
        }

        component: any;

        root: any;

        refs: Record<string, any> = {};

        collapsed = false;

        constructor(component: any) {
          this.component = component || {};
          this.root = { key: 'root' };
        }

        attach(_element: Element) {
          return _element;
        }

        checkCondition(row: any) {
          (this as any)._lastRow = row;
          return true;
        }
      },
    },
  },
}));

const utilsSpy = vi.hoisted(() => ({
  addCalls: [] as string[][],
}));
vi.mock('#web-components/utils', () => ({
  __esModule: true,
  addUniqClasses: (...classes: string[]) => {
    utilsSpy.addCalls.push(classes);
    return classes.filter(Boolean).join(' ');
  },
  modifySelectRowData: (_component: any, _root: any, row: any) => ({ ...row, _modified: true }),
}));

vi.mock('#web-components/assets/icons/popupIcon.svg', () => ({
  __esModule: true,
  default: 'icon-url.svg',
}));

describe('CustomFieldSet', () => {
  beforeEach(() => {
    utilsSpy.addCalls.length = 0;
  });

  it('merges custom classes in constructor', () => {
    render(<div />);
    const instance = new (CustomFieldSet as any)({ customClass: 'prev' }, {}, {});
    expect(instance.component.customClass).toContain('prev');
    expect(utilsSpy.addCalls.length).toBe(1);
    // ensure at least 3 args were provided to addUniqClasses: bootstrap, fieldset, prev
    expect(utilsSpy.addCalls[0].length).toBeGreaterThanOrEqual(3);
  });

  it('attach appends icon when collapsible and toggles non-collapsed when not collapsed', () => {
    render(<div />);
    const instance = new (CustomFieldSet as any)({ collapsible: true }, {}, {});
    const header = document.createElement('div');
    instance.refs = { header };
    instance.collapsed = false;

    const host = document.createElement('div');
    instance.attach(host);

    const img = header.querySelector('img');
    expect(img).toBeTruthy();
    expect(img?.getAttribute('src')).toBe('icon-url.svg');
    expect(header.classList.contains('non-collapsed')).toBe(true);
  });

  it('attach does not toggle class when collapsed=true and no icon when non-collapsible', () => {
    render(<div />);
    const instance = new (CustomFieldSet as any)({ collapsible: false }, {}, {});
    const header = document.createElement('div');
    instance.refs = { header };
    instance.collapsed = true;

    const host = document.createElement('div');
    instance.attach(host);

    const img = header.querySelector('img');
    expect(img).toBeNull();
    expect(header.classList.contains('non-collapsed')).toBe(false);
  });

  it('checkCondition passes modified row to super', () => {
    render(<div />);
    const instance = new (CustomFieldSet as any)({}, {}, {});
    const result = instance.checkCondition({ a: 1 }, { b: 2 });
    expect(result).toBe(true);
    expect(instance._lastRow).toHaveProperty('_modified', true);
  });

  // Extra case: exposes real settings via static editForm
  it('editForm points to the real settings form', () => {
    render(<div />);
    expect((CustomFieldSet as any).editForm).toBe(settingsForm);
  });
});
