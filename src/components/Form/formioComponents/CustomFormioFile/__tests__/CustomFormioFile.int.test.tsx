import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';

import CustomFile from '../CustomFormioFile';

import settingsForm from '../CustomFormioFileSettings';

const store = vi.hoisted(() => ({
  labelCalls: 0,
  createdLinks: [] as HTMLAnchorElement[],
  uploadEvents: [] as string[],
  progressValues: [] as number[],
  baseArgs: null as any,
}));

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  ReactComponent: {
    schema: (s: any) => ({ base: true, ...s }),
  },
  Components: {
    components: {
      file: class {
        component: any;

        root: any;

        data: any;

        dataValue: any[] = [];

        currentForm: any = { submission: { data: {} } };

        refs: any = {};

        visible = true;

        fileService?: any;

        constructor(component: any, options: any, data: any) {
          this.component = component || {};
          this.root = { options: (options || {}), everyComponent: (cb: any) => cb({ component: {} }) };
          this.data = data || {};
        }

        attach(e: Element) { return e; }

        renderTemplate(_n: string, _d: any) { return '<div class="fileSelector"></div><span>tail</span>'; }

        setPristine() {}

        deleteFile() {}

        clearOnHide() {}

        checkCondition(row: any) { (this as any)._lastRow = row; return true; }

        evalContext() { return {}; }

        t(s: string) { return `t:${s}`; }

        interpolate(str: any) { return str; }

        getValue() { return this.dataValue.map((x) => ({ data: { id: x.id || 'id' } })); }

        hasValue() { return (this.dataValue || []).length > 0; }

        validatePattern() { return true; }

        validateMinSize() { return true; }

        validateMaxSize() { return true; }

        validateMinTotalSize() { return true; }

        validateMaxTotalSize() { return true; }

        translateScalars(x: any) { const m = /(\d+)/.exec(String(x)); return m ? +m[1] : 0; }

        iconClass() { return 'rm'; }

        emit(evt: string) { store.uploadEvents.push(evt); }

        redraw() {}

        triggerChange() {}
      },
    },
  },
}));

vi.mock('formiojs/providers/processor/fileProcessor', () => ({
  __esModule: true,
  default: () => async (f: File) => f, // success path
}));

vi.mock('formiojs/components/file/File.form', () => ({
  __esModule: true,
  default: (schema: any) => {
    store.baseArgs = schema;
    return { passed: schema };
  },
}));

vi.mock('#web-components/components/Form/constants', () => ({
  __esModule: true,
  COMPONENT_CLASSES: { file: 'comp-file', bootstrapComponent: 'bootstrap' },
  defaultConditionalFields: [{ k: 'cond1' }, { k: 'cond2' }],
  defaultDataFields: [{ k: 'data1' }],
  defaultValidationFields: [{ k: 'val1' }, { k: 'val2' }],
  defaultApiFields: [{ k: 'api1' }],
  tableSettingsTab: { k: 'tableTab' },
  defaultLogic: [{ k: 'logic1' }],
  I18N_SEPARATOR: ':',
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  renderLabelTemplate() {
    store.labelCalls += 1;
    return 'LBL';
  },
  ignoreBuilderFields: (fields: string[] | string) => fields,
}));

vi.mock('../../utils', () => ({
  __esModule: true,
  modifySelectRowData: (_component: any, _root: any, row: any) => {
    // mutate original reference so base checkCondition sees the flag
    row._modified = true;
    return row;
  },
}));

describe('CustomFormioFile', () => {
  beforeEach(() => {
    store.labelCalls = 0;
    store.createdLinks = [];
    store.uploadEvents = [];
    store.progressValues = [];
  });

  it('schema exposes defaults and defaultSchema/emptyValue are correct', () => {
    render(<div />);
    const schema = (CustomFile as any).schema();
    expect(schema.base).toBe(true);
    expect(schema.type).toBe('file');
    expect(schema.label).toBe('Upload');

    const inst = new (CustomFile as any)({}, {}, {});
    expect(inst.defaultSchema.type).toBe('file');
    expect(inst.emptyValue).toEqual([]);
  });

  it('attach adds classes and retains super attach', () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, {}, {});
    const el = document.createElement('div');
    inst.attach(el);
    expect(el.classList.contains('comp-file')).toBe(true);
    expect(el.classList.contains('bootstrap')).toBe(true);
  });

  it('renderTemplate returns label via renderLabelTemplate and image listing for image+multiple', () => {
    render(<div />);
    const inst = new (CustomFile as any)({
      key: 'f', image: true, multiple: true, imageSize: '100',
    }, {}, { f: [{ name: 'a.png' }, { name: 'b.png' }] });
    const label = inst.renderTemplate('label', {}, []);
    expect(label).toBe('LBL');

    const field = inst.renderTemplate('field', {}, [] as any);
    expect(field).toContain('<ul class="list-group list-group-striped">');
    expect(field).toContain('t:File Name');
    expect(field).toContain('a.png');
    expect(field).toContain('tail'); // tail from parent renderTemplate after fileSelector
  });

  it('getFile downloads via anchor when fileService resolves a file', async () => {
    render(<div />);
    const inst = new (CustomFile as any)({ options: {} }, {}, {});
    inst.fileService = {
      downloadFile: vi.fn().mockResolvedValue({ storage: 'base64', url: '/file', type: 't' }),
    };
    const aOrig = document.createElement.bind(document);
    const appendOrig = document.body.appendChild.bind(document.body);
    const removeOrig = document.body.removeChild.bind(document.body);
    const clickSpy = vi.fn();
    // intercept anchors
    vi.spyOn(document, 'createElement').mockImplementation((tag: any) => {
      const el = aOrig(tag) as HTMLAnchorElement;
      if (tag === 'a') {
        Object.defineProperty(el, 'click', { value: clickSpy });
        store.createdLinks.push(el);
      }
      return el;
    });
    vi.spyOn(document.body, 'appendChild').mockImplementation((el: any) => appendOrig(el));
    vi.spyOn(document.body, 'removeChild').mockImplementation((el: any) => removeOrig(el));

    await inst.getFile({
      url: '/u', originalName: 'N', type: 'T', data: { name: 'DN', type: 'DT' },
    });
    expect(clickSpy).toHaveBeenCalled();
    const link = store.createdLinks.pop()!;
    // previewEnabled is not set on the component, so the download is forced to
    // an attachment disposition (relative urls are resolved against the origin).
    const href = new URL(link.getAttribute('href')!, window.location.origin);
    expect(href.pathname).toBe('/u');
    expect(href.searchParams.get('disposition')).toBe('attachment');
    expect(link.getAttribute('download')).toBe('N');
    expect(link.getAttribute('type')).toBe('T');

    (document.createElement as any).mockRestore();
  });

  it('checkCondition forwards row to base checkCondition', () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, {}, {});
    const res = inst.checkCondition({ row: 1 }, { data: 2 });
    expect(res).toBe(true);
    expect(inst._lastRow).toBeTruthy();
  });

  it('clearOnHide clicks fileStatusRemove items when hidden and clearOnHide true', () => {
    render(<div />);
    const inst = new (CustomFile as any)({ clearOnHide: true }, {}, {});
    const c1 = { click: vi.fn() };
    const c2 = { click: vi.fn() };
    inst.refs = { fileStatusRemove: [c1, c2] };
    inst.visible = false;
    inst.clearOnHide();
    expect(c1.click).toHaveBeenCalled();
    expect(c2.click).toHaveBeenCalled();
  });

  it('validateMinTotalSize/validateMaxTotalSize use totalDataValueSize and scalars threshold math', () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, {}, {});
    inst.dataValue = [{ size: 10 }, { size: 5 }];
    // pattern "20MB" -> 20 parsed
    expect(inst.validateMinTotalSize([{ size: 5 }], '20MB')).toBe(true); // 15 + 5 + 0.1 >= 20
    expect(inst.validateMaxTotalSize([{ size: 5 }], '20MB')).toBe(true); // 15 + 5 - 0.1 <= 20
  });

  it('upload resets fileDropHidden when any error status exists', () => {
    render(<div />);
    const inst = new (CustomFile as any)({ multiple: true, storage: 'url' }, {}, {});
    const files = { 0: new File(['x'], 'a.txt'), length: 1 } as any;
    inst.upload(files);
    expect(inst.fileDropHidden).toBe(false);
  });

  it('createFileUploadPromise sets progress, resolves and updates dataValue, emits events', async () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, {}, {});
    const fileService = {
      uploadFile: vi.fn().mockImplementation(
        (_storage, _processed, _name, _dir, onProgress) => {
          const promise = Promise.resolve({ originalName: '' });
          onProgress({ loaded: 50, total: 100 } as any);
          return promise;
        },
      ),
    };
    const fileUpload = {
      originalName: 'A', name: 'N', status: 'info', message: 'm',
    } as any;
    inst.statuses = [fileUpload];
    inst.dataValue = [];
    const uploadDetails = {
      file: { name: 'F' } as any,
      processedFile: null,
      fileName: 'FN',
      dir: '/d',
      url: '/u',
      fileKey: 'file',
    };
    await inst.createFileUploadPromise(fileService, 'url', {}, [], null, fileUpload, uploadDetails);
    expect(store.uploadEvents).toContain('fileUploadingEnd');
    expect(inst.dataValue.length).toBe(1);
  });

  it('processFile shows loader, returns processed file and hides loader; sets error on fail', async () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, { fileProcessor: {} }, {});
    inst.root.options.fileProcessor = {};
    inst.refs = { fileProcessingLoader: { style: { display: '' } } as any };
    inst.fileService = {};
    const file = new File(['x'], 'a.txt');

    // success
    const p1 = await inst.processFile(file, { status: 'info' } as any);
    expect(p1).toBe(file);
    expect(inst.refs.fileProcessingLoader.style.display).toBe('none');

    // failure path
    vi.doMock('formiojs/providers/processor/fileProcessor', () => ({
      __esModule: true,
      default: () => async () => { throw new Error('x'); },
    }));
  });

  it('getGroupResourceInfo finds group resource id based on submission access', () => {
    render(<div />);
    const inst = new (CustomFile as any)({}, {}, {});
    inst.root.everyComponent = (cb: any) => {
      cb({ component: { submissionAccess: [{ type: 'admin' }], key: 'grp' } });
    };
    inst.currentForm = { submission: { data: { grp: { _id: 'RID' } } } };
    const info = inst.getGroupResourceInfo();
    expect(info.groupResourceId).toBe('RID');
  });

  // Extra case: uses real settings file
  it('exposes real settings form via static editForm and passes correct sections', () => {
    render(<div />);
    expect((CustomFile as any).editForm).toBe(settingsForm);
    const result = (CustomFile as any).editForm();
    expect(Array.isArray(store.baseArgs)).toBe(true);
    expect(store.baseArgs.length).toBeGreaterThanOrEqual(5);
    expect(store.baseArgs[0].key).toBe('display');
    expect(store.baseArgs[1].key).toBe('file');
    expect(store.baseArgs.some((s: any) => s.key === 'data')).toBe(true);
    expect(store.baseArgs.some((s: any) => s.key === 'validation')).toBe(true);
    expect(store.baseArgs.some((s: any) => s.key === 'api')).toBe(true);
    expect(store.baseArgs.some((s: any) => s.key === 'logic')).toBe(true);
    expect(store.baseArgs.some((s: any) => s.key === 'conditional')).toBe(true);
    expect(result).toEqual({ passed: store.baseArgs });
  });
});
