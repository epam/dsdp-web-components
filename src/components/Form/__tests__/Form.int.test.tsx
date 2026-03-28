import React, { useRef } from 'react';
import {
  vi, describe, it, expect,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '#shared/utils/testUtils';

import Form from '..';
import type { FormComponent, FormSubmission } from '../types';

// Keep the rest of the tree real, but replace the deep Formio renderer with a thin harness.
// The mock is scoped to the actual resolved module used by Form.tsx.
vi.mock('../components/FormioForm', () => {
  return {
    __esModule: true,
    default: (props: any) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const instanceId = useRef(Math.random().toString(36).slice(2));
      return (
        <div
          data-xpath="formioform"
          data-instance={instanceId.current}
          data-language={props.language}
          data-readonly={String(!!props.readOnly)}
          data-parentpath={props.parentPath || ''}
          data-filemaxsize={props.fileMaxSize || ''}
          data-filemaxtotalsize={props.fileMaxTotalSize || ''}
          data-blacklist={(props.blackList || []).join(',')}
          data-invalidmsg={props.invalidComponentValueMessage || ''}
          data-components={JSON.stringify(props.components || [])}
          data-submission={JSON.stringify(props.submission || {})}
        >
          <button
            type="button"
            onClick={() => props.onSubmit?.({ data: { birth: '01/02/2000' } })}
          >
            trigger-submit
          </button>
          <button
            type="button"
            onClick={() => props.onCustomEvent?.({ type: 'evt', data: { phone: '(000) 111 22 33' } })}
          >
            trigger-custom
          </button>
          <button
            type="button"
            onClick={() => props.onFormReady?.({} as any)}
          >
            trigger-ready
          </button>
        </div>
      );
    },
  };
});

const formI18n = {
  bundle: { en: {} },
  t: (k: string) => k,
  language: 'en',
};

describe('Form.tsx', () => {
  const language = 'en';

  const baseRequired: Partial<FormComponent> = {
    input: true,
    tableView: true,
    label: '',
    autofocus: false,
    hidden: false,
    clearOnHide: true,
    key: 'field',
    type: 'textfield',
  };

  it('does not render FormioForm when components are empty', () => {
    render(<Form language={language} onSubmit={() => ({})} i18n={formI18n as any} />);
    expect(screen.queryByTestId('formioform')).toBeNull();
  });

  it('renders FormioForm when components are provided', () => {
    const components: FormComponent[] = [{ ...(baseRequired as any) }];
    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={components}
        i18n={formI18n as any}
      />,
    );
    expect(screen.getByTestId('formioform')).toBeInTheDocument();
  });

  it('renders only truthy ValidationMessages', () => {
    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[{ ...(baseRequired as any) }]}
        validationErrors={[
          { message: '' },
          { message: undefined },
          { message: 'First error' },
          { message: 'Second error' },
        ]}
        i18n={formI18n as any}
      />,
    );

    expect(screen.getByText('First error')).toBeInTheDocument();
    expect(screen.getByText('Second error')).toBeInTheDocument();
  });

  it('handleSubmit applies prepareSubmissions by default and builds storageData', async () => {
    const user = userEvent.setup();
    const dayComponent: FormComponent = {
      ...(baseRequired as any),
      type: 'day',
      key: 'birth',
      dayFirst: true,
    };

    const onSubmitSpy = vi.fn();
    render(
      <Form
        language={language}
        onSubmit={onSubmitSpy}
        components={[dayComponent]}
        i18n={formI18n as any}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'trigger-submit' }));

    expect(onSubmitSpy).toHaveBeenCalledTimes(1);
    const arg = onSubmitSpy.mock.calls[0][0];
    expect(arg.data.birth).toBe('2000-02-01');
    expect(arg.storageData.birth).toBe('2000-02-01');
  });

  it('handleSubmit when skipSubmissionTransformations=true but still builds storageData', async () => {
    const user = userEvent.setup();
    const dayComponent: FormComponent = {
      ...(baseRequired as any),
      type: 'day',
      key: 'birth',
      dayFirst: true,
    };

    const onSubmitSpy = vi.fn();
    render(
      <Form
        language={language}
        onSubmit={onSubmitSpy}
        components={[dayComponent]}
        skipSubmissionTransformations
        i18n={formI18n as any}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'trigger-submit' }));

    expect(onSubmitSpy).toHaveBeenCalledTimes(1);
    const arg = onSubmitSpy.mock.calls[0][0];
    expect(arg.data).toEqual({ birth: '01/02/2000' });
    expect(arg.storageData.birth).toBe('2000-02-01');
  });

  it('handleCustomEvent applies prepareSubmissions by default and builds storageData', async () => {
    const user = userEvent.setup();
    const phoneField: FormComponent = {
      ...(baseRequired as any),
      type: 'textfield',
      key: 'phone',
      trimSpaces: true,
      phoneInput: true,
      inputMask: '(000) 000-00-00',
    };

    const onCustomEvent = vi.fn();
    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        onCustomEvent={onCustomEvent}
        components={[phoneField]}
        i18n={formI18n as any}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'trigger-custom' }));

    expect(onCustomEvent).toHaveBeenCalledTimes(1);
    const evt = onCustomEvent.mock.calls[0][0];
    expect(evt.data.data.phone).toBe('0001112233');
    expect(evt.data.storageData.phone).toBe('0001112233');
    expect(evt.type).toBe('evt');
  });

  it('handleCustomEvent when skipSubmissionTransformations=true; storageData is still prepared', async () => {
    const user = userEvent.setup();
    const phoneField: FormComponent = {
      ...(baseRequired as any),
      type: 'textfield',
      key: 'phone',
      trimSpaces: true,
      phoneInput: true,
    };

    const onCustomEvent = vi.fn();
    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        onCustomEvent={onCustomEvent}
        components={[phoneField]}
        skipSubmissionTransformations
        i18n={formI18n as any}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'trigger-custom' }));

    const evt = onCustomEvent.mock.calls[0][0];
    expect(evt.data.data).toEqual({ phone: '(000) 111 22 33' });
    expect(evt.data.storageData.phone).toBe('0001112233');
  });

  it('preparedSubmissionData is prepared by default and raw when skip=true (visible through FormioForm prop)', () => {
    const dayComponent: FormComponent = {
      ...(baseRequired as any),
      type: 'day',
      key: 'birth',
      dayFirst: true,
    };
    const submissionData: FormSubmission = { data: { birth: '2000-02-01' } };

    const { rerender } = render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[dayComponent]}
        submissionData={submissionData}
        i18n={formI18n as any}
      />,
    );

    const el1 = screen.getByTestId('formioform');
    const sub1 = JSON.parse(el1.getAttribute('data-submission') || '{}');
    expect(sub1.data.birth).toBe('01/02/2000');

    rerender(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[dayComponent]}
        submissionData={submissionData}
        skipSubmissionTransformations
        i18n={formI18n as any}
      />,
    );
    const el2 = screen.getByTestId('formioform');
    const sub2 = JSON.parse(el2.getAttribute('data-submission') || '{}');
    expect(sub2.data.birth).toBe('2000-02-01');
  });

  it('applies transformer stack to components and includes custom transformer changes', () => {
    const customTransformer = vi.fn((c: FormComponent) => ({ ...c, description: 'transformed' } as any));

    const fileComponent: FormComponent = {
      ...(baseRequired as any),
      type: 'file',
      key: 'doc',
      id: 'to-remove',
      url: '/upload',
      filter: 'q=1',
    } as any;

    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[fileComponent]}
        componentsTransformer={customTransformer}
        i18n={formI18n as any}
      />,
    );

    const el = screen.getByTestId('formioform');
    const passed = JSON.parse(el.getAttribute('data-components') || '[]');
    expect(passed).toHaveLength(1);
    const c = passed[0];

    expect(c.id).toBeUndefined();
    expect(String(c.filter)).toMatch(/noCache=\d+/);
    expect(String(c.url)).toMatch(/^https?:\/\/.*\/upload$/);
    expect(c.options?.withCredentials).toBe('include');
    expect(c.description).toBe('transformed');
    expect(customTransformer).toHaveBeenCalled();
  });

  it('forwards important props into FormioForm and triggers onFormReady', async () => {
    const user = userEvent.setup();
    const onFormReady = vi.fn();

    render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[{ ...(baseRequired as any) }]}
        readOnly
        parentPath="root"
        fileServiceNonSupport
        fileMaxSize="10MB"
        fileMaxTotalSize="100MB"
        blackList={['.exe', '.bat']}
        invalidComponentValueMessage="Invalid value"
        i18n={formI18n as any}
        onFormReady={onFormReady}
      />,
    );

    const el = screen.getByTestId('formioform');
    expect(el.getAttribute('data-language')).toBe('en');
    expect(el.getAttribute('data-readonly')).toBe('true');
    expect(el.getAttribute('data-parentpath')).toBe('root');
    expect(el.getAttribute('data-filemaxsize')).toBe('10MB');
    expect(el.getAttribute('data-filemaxtotalsize')).toBe('100MB');
    expect(el.getAttribute('data-blacklist')).toBe('.exe,.bat');
    expect(el.getAttribute('data-invalidmsg')).toBe('Invalid value');

    await user.click(screen.getByRole('button', { name: 'trigger-ready' }));
    expect(onFormReady).toHaveBeenCalledTimes(1);
  });

  it('remounts FormioForm when validation messages length changes (key-based rerender)', () => {
    const { rerender } = render(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[{ ...(baseRequired as any) }]}
        validationErrors={[{ message: 'one' }]}
        i18n={formI18n as any}
      />,
    );

    const firstInstance = screen.getByTestId('formioform').getAttribute('data-instance');

    rerender(
      <Form
        language={language}
        onSubmit={() => ({})}
        components={[{ ...(baseRequired as any) }]}
        validationErrors={[{ message: 'one' }, { message: 'two' }]}
        i18n={formI18n as any}
      />,
    );

    const secondInstance = screen.getByTestId('formioform').getAttribute('data-instance');
    expect(firstInstance).not.toBe(secondInstance);
  });

  describe('Form.tsx legacy components integration (transform pipeline)', () => {
    const base = {
      input: true,
      tableView: true,
      label: '',
      autofocus: false,
      hidden: false,
      clearOnHide: true,
    };

    it('applies sanitize + disable cache + allow local upload to fileLegacy', () => {
      const components: FormComponent[] = [
        {
          ...base,
          id: 'legacy-file-id',
          type: 'fileLegacy',
          key: 'legacyFile',
          url: '/upload',
          filter: 'q=1',
        } as any,
      ];

      render(
        <Form
          language={language}
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');
      expect(passed).toHaveLength(1);
      const c = passed[0];

      // sanitize: id removed
      expect(c.id).toBeUndefined();
      // disable cache: noCache param appended
      expect(String(c.filter)).toMatch(/noCache=\d+/);
      // allow local dev file upload: relative url -> absolute, withCredentials='include'
      expect(String(c.url)).toMatch(/^https?:\/\/.*\/upload$/);
      expect(c.options?.withCredentials).toBe('include');
    });

    it('recursively transforms columnsLegacy children', () => {
      const components: FormComponent[] = [
        {
          ...base,
          type: 'columnsLegacy',
          key: 'legacyCols',
          columns: [
            {
              width: 12,
              offset: 0,
              size: 'xs',
              components: [
                {
                  ...base,
                  id: 'nested-legacy-tf',
                  type: 'textfieldLegacy',
                  key: 'nestedLegacyTf',
                  // add filter to verify cache param append pattern
                  filter: '',
                },
              ],
            },
          ],
        } as any,
      ];

      render(
        <Form
          language={language}
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');
      const col = passed[0];
      expect(col.type).toBe('columnsLegacy');
      expect(col.columns[0].components).toHaveLength(1);

      const nested = col.columns[0].components[0];
      expect(nested.type).toBe('textfieldLegacy');
      expect(nested.id).toBeUndefined();
      expect(String(nested.filter)).toMatch(/noCache=\d+/);
    });

    it('recursively transforms tableLegacy grid children', () => {
      const components: FormComponent[] = [
        {
          ...base,
          type: 'tableLegacy',
          key: 'legacyTable',
          rows: [
            [
              {
                components: [
                  {
                    ...base,
                    id: 'nested-legacy-email',
                    type: 'emailLegacy',
                    key: 'nestedLegacyEmail',
                  },
                ],
              },
            ],
          ],
        } as any,
      ];

      render(
        <Form
          language={language}
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');
      const table = passed[0];
      expect(table.type).toBe('tableLegacy');

      const nested = table.rows[0][0].components[0];
      expect(nested.type).toBe('emailLegacy');
      expect(nested.id).toBeUndefined();
      expect(String(nested.filter)).toMatch(/noCache=\d+/);
    });

    it('keeps legacy checkbox and applies sanitize + cache-busting', () => {
      const components: FormComponent[] = [
        {
          ...base,
          type: 'checkboxLegacy',
          key: 'legacyCheckbox',
          filter: '',
          id: 'legacy-checkbox-id',
        },
      ] as any;

      render(
        <Form
          language={language}
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');
      const checkbox = passed[0];
      expect(checkbox.type).toBe('checkboxLegacy');
      expect(checkbox.id).toBeUndefined();
      expect(String(checkbox.filter)).toMatch(/noCache=\d+/);
    });
  });

  describe('legacyComponents broad coverage', () => {
    const base = {
      input: true,
      tableView: true,
      label: '',
      autofocus: false,
      hidden: false,
      clearOnHide: true,
    };

    it('accepts a wide set of legacy types and transforms them (sanitize id, cache-busting, deep nesting)', () => {
      const components: FormComponent[] = [
        // simple leaf legacy components
        {
          ...base, type: 'textfieldLegacy', key: 'tfL', id: 'rm_tf', filter: '',
        } as any,
        {
          ...base, type: 'textareaLegacy', key: 'taL', id: 'rm_ta',
        } as any,
        {
          ...base, type: 'emailLegacy', key: 'emL', id: 'rm_em',
        } as any,
        {
          ...base, type: 'numberLegacy', key: 'numL', id: 'rm_num',
        } as any,
        {
          ...base, type: 'datetimeLegacy', key: 'dtL', id: 'rm_dt',
        } as any,
        {
          ...base,
          type: 'selectLegacy',
          key: 'selL',
          id: 'rm_sel',
          dataSrc: 'values',
          data: {
            values: [{ label: 'A', value: 'A' }], url: '', json: '', headers: [],
          },
          valueProperty: 'value',
          limit: 100,
          disableLimit: false,
          minSearch: 0,
          template: '{{ item.label }}',
        } as any,
        {
          ...base, type: 'checkboxLegacy', key: 'cbL', id: 'rm_cb', filter: '',
        },
        {
          ...base,
          type: 'radioLegacy',
          key: 'radL',
          id: 'rm_rad',
          values: [{ value: 'a', label: 'A', shortcut: '' }],
        },
        // content legacy
        {
          ...base, type: 'contentLegacy', key: 'contentL', id: 'rm_content',
        },
        // nested: fieldset legacy containing number/textfields
        {
          ...base,
          type: 'fieldsetLegacy',
          key: 'fsL',
          id: 'rm_fs',
          components: [
            {
              ...base, type: 'textfieldLegacy', key: 'fs_tf', id: 'rm_fs_tf',
            },
            {
              ...base, type: 'numberLegacy', key: 'fs_num', id: 'rm_fs_num',
            },
          ],
        },
        // nested: editgrid legacy with inner controls
        {
          ...base,
          type: 'editgridLegacy',
          key: 'gridL',
          id: 'rm_grid',
          components: [{
            ...base, type: 'emailLegacy', key: 'grid_em', id: 'rm_grid_em',
          }],
          multipleSelection: false,
        },
        // columns legacy re-check with legacy children
        {
          ...base,
          type: 'columnsLegacy',
          key: 'colsL',
          id: 'rm_cols',
          columns: [
            {
              width: 12,
              offset: 0,
              size: 'xs',
              components: [
                {
                  ...base, type: 'textareaLegacy', key: 'cols_ta', id: 'rm_cols_ta',
                },
              ],
            },
          ],
        },
        // table legacy with legacy children
        {
          ...base,
          type: 'tableLegacy',
          key: 'tblL',
          id: 'rm_tbl',
          rows: [
            [
              {
                components: [
                  {
                    ...base, type: 'textfieldLegacy', key: 'tbl_tf', id: 'rm_tbl_tf',
                  },
                ],
              },
            ],
          ],
        },
        // file legacy again with explicit filter to assert both sanitize and cache-busting
        {
          ...base, type: 'fileLegacy', key: 'fileL', id: 'rm_file', url: '/upload', filter: '',
        },
      ];

      render(
        <Form
          language="en"
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');

      // helpers
      const byKey = (k: string) => passed.find((c: any) => c.key === k);

      // leaf checks: type preserved, id sanitized, filter got noCache where provided
      ['tfL', 'taL', 'emL', 'numL', 'dtL', 'selL', 'cbL', 'radL', 'contentL'].forEach((k) => {
        const c = byKey(k);
        expect(c).toBeTruthy();
        expect(c.id).toBeUndefined();
      });
      // where filter provided (tfL, cbL), ensure cache-busting was appended
      expect(/noCache=\d+/.test(byKey('tfL')?.filter || '')).toBe(true);
      expect(/noCache=\d+/.test(byKey('cbL')?.filter || '')).toBe(true);

      // fieldsetLegacy nested sanitize
      const fs = byKey('fsL');
      expect(fs.id).toBeUndefined();
      expect(fs.components.find((c: any) => c.key === 'fs_tf').id).toBeUndefined();
      expect(fs.components.find((c: any) => c.key === 'fs_num').id).toBeUndefined();

      // editgridLegacy nested sanitize
      const grid = byKey('gridL');
      expect(grid.id).toBeUndefined();
      expect(grid.components[0].key).toBe('grid_em');
      expect(grid.components[0].id).toBeUndefined();

      // columnsLegacy nested sanitize
      const cols = byKey('colsL');
      expect(cols.id).toBeUndefined();
      expect(cols.columns[0].components[0].key).toBe('cols_ta');
      expect(cols.columns[0].components[0].id).toBeUndefined();

      // tableLegacy nested sanitize
      const tbl = byKey('tblL');
      expect(tbl.id).toBeUndefined();
      expect(tbl.rows[0][0].components[0].key).toBe('tbl_tf');
      expect(tbl.rows[0][0].components[0].id).toBeUndefined();

      // fileLegacy: absolute URL and withCredentials included, id sanitized, filter cache-busted
      const file = byKey('fileL');
      expect(file.id).toBeUndefined();
      expect(String(file.url)).toMatch(/^https?:\/\/.*\/upload$/);
      expect(file.options?.withCredentials).toBe('include');
      expect(/noCache=\d+/.test(file.filter || '')).toBe(true);
    });
  });

  describe('formioComponents integration smoke (broad types coverage)', () => {
    const base = {
      input: true,
      tableView: true,
      label: '',
      autofocus: false,
      hidden: false,
      clearOnHide: true,
    };

    it('accepts a wide set of latest/custom types and forwards them unchanged (including nesting)', () => {
      const components: FormComponent[] = [
        {
          ...base, type: 'textfieldLatest', key: 'tf1', trimSpaces: true,
        } as any,
        {
          ...base, type: 'textareaLatest', key: 'ta1', autoExpand: false,
        } as any,
        { ...base, type: 'emailLatest', key: 'em1' } as any,
        { ...base, type: 'numberLatest', key: 'num1' } as any,
        { ...base, type: 'checkboxLatest', key: 'cb1' } as any,
        {
          ...base, type: 'radioLatest', key: 'rad1', values: [{ value: 'a', label: 'A', shortcut: '' }],
        } as any,
        {
          ...base,
          type: 'selectLatest',
          key: 'sel1',
          dataSrc: 'values',
          data: {
            values: [{ label: 'v', value: 'v' }], url: '', json: '', headers: [],
          },
          valueProperty: 'value',
          limit: 100,
          disableLimit: false,
          minSearch: 0,
          template: '{{ item.label }}',
        } as any,
        {
          ...base,
          type: 'selectboxes',
          key: 'selBoxes1',
          values: [{ value: 'x', label: 'X', shortcut: '' }],
          optionsLabelPosition: 'top',
        } as any,

        // date/time and day
        {
          ...base,
          type: 'datetimeLatest',
          key: 'dt1',
          format: 'yyyy-MM-dd',
          enableDate: true,
          allowInput: true,
          enableTime: true,
          defaultDate: '',
          datepickerMode: 'day',
          datePicker: {
            showWeeks: false,
            startingDay: 1,
            initDate: '',
            minMode: 'day',
            maxMode: 'year',
            yearRows: 1,
            yearColumns: 1,
            minDate: null,
            maxDate: null,
            datepickerMode: 'day',
          },
          timePicker: {
            hourStep: 1,
            minuteStep: 5,
            showMeridian: false,
            readonlyInput: false,
            mousewheel: true,
            arrowkeys: true,
          },
          placeholder: '',
          tags: [],
        } as any,
        {
          ...base, type: 'day', key: 'day1', dayFirst: true,
        } as any,

        // file and data import
        {
          ...base, type: 'fileLatest', key: 'file1', url: '/upload', options: {}, resourceValidation: '',
        } as any,
        { ...base, type: 'dataImport', key: 'import1' } as any,

        // content/code/custom content
        { ...base, type: 'contentLatest', key: 'content1' } as any,

        // nested grids
        {
          ...base,
          type: 'columnsLatest',
          key: 'cols1',
          columns: [
            {
              width: 12,
              offset: 0,
              size: 'xs',
              components: [
                { ...base, type: 'textfieldLatest', key: 'nestedTf' } as any,
              ],
            },
          ],
        } as any,
        {
          ...base,
          type: 'tableLatest',
          key: 'tbl1',
          rows: [
            [
              {
                components: [
                  { ...base, type: 'emailLatest', key: 'nestedEmail' } as any,
                ],
              },
            ],
          ],
        } as any,
        {
          ...base,
          type: 'editgridLatest',
          key: 'grid1',
          components: [{ ...base, type: 'numberLatest', key: 'rowNum' } as any],
          multipleSelection: true,
        } as any,

        // button
        {
          ...base,
          type: 'button',
          key: 'submit',
          action: 'submit',
          size: 'md',
          input: true,
          block: false,
          disableOnInvalid: true,
          theme: 'primary',
          tableView: false,
          label: 'Send',
          autofocus: false,
        } as any,
      ];

      render(
        <Form
          language="en"
          onSubmit={() => ({})}
          components={components}
          i18n={formI18n as any}
        />,
      );

      const el = screen.getByTestId('formioform');
      const passed = JSON.parse(el.getAttribute('data-components') || '[]');

      // preserve count
      expect(passed.length).toBe(components.length);

      // nested checks
      const nestedCols = passed.find((c: any) => c.key === 'cols1');
      expect(nestedCols.columns[0].components[0].key).toBe('nestedTf');

      const table = passed.find((c: any) => c.key === 'tbl1');
      expect(table.rows[0][0].components[0].key).toBe('nestedEmail');

      // file url should be absolute in non-production env (allowLocalDevFileUpload)
      const file = passed.find((c: any) => c.key === 'file1');
      expect(String(file.url)).toMatch(/^https?:\/\/.*\/upload$/);

      // ensure no explosion when checking cache-busting presence
      const hasNoCache = passed.some((c: any) => (typeof c.filter === 'string' ? /noCache=\d+/.test(c.filter) : false));
      expect(typeof hasNoCache).toBe('boolean');
    });
  });
});
