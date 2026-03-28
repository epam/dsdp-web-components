import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

import FileService from '../FileService';

vi.mock('#web-components/components/Formio', () => ({
  __esModule: true,
  Formio: {
    projectUrl: 'https://project.example',
    formId: '',
    submissionId: '',
    loadForm: vi.fn(),
  },
}));

const cookieJar: Record<string, string> = {};
vi.mock('js-cookie', () => ({
  __esModule: true,
  default: {
    set: vi.fn((k: string, v: string) => { cookieJar[k] = v; }),
    get: vi.fn((k: string) => cookieJar[k]),
  },
}));

vi.mock('uuid', () => ({
  __esModule: true,
  v4: vi.fn(() => 'uuid-123'),
}));

class MockXHR {
  static readonly defaults = {
    status: 200,
    response: '{}',
    responseURL: 'https://resp/endpoint',
  };

  static readonly instances: any[] = [];

  upload: any = {};

  headers: Record<string, string> = {};

  method = '';

  url = '';

  body: any;

  status = MockXHR.defaults.status;

  response: any = MockXHR.defaults.response;

  responseURL: any = MockXHR.defaults.responseURL;

  onload: () => void = () => {};

  onerror: () => void = () => {};

  onabort: () => void = () => {};

  constructor() {
    MockXHR.instances.push(this);
  }

  setRequestHeader(k: string, v: string) { this.headers[k] = v; }

  open(method: string, url: string) { this.method = method; this.url = url; }

  send(body: any) { this.body = body; setTimeout(() => this.onload()); }

  abort() {}
}
const setXHRDefaults = (status: number, response: any, responseURL?: string) => {
  MockXHR.defaults.status = status;
  MockXHR.defaults.response = typeof response === 'string' ? response : JSON.stringify(response);
  if (responseURL) MockXHR.defaults.responseURL = responseURL;
};

describe('FileService', () => {
  const i18n = {
    language: 'en',
    t: (key: string, params?: any) => {
      if (key === 'File is too big; it must be at most {{ size }}') return `tooBig:${params?.size}`;
      if (key === 'Total file size is too big; it must be at most {{ size }}') return `batchTooBig:${params?.size}`;
      if (key === 'unauthorizedRequest') return 'unauthorized';
      if (key === 'taskNotAvailable') return 'notAvailable';
      if (key === 'taskCompleted') return 'completed';
      if (key === 'defaultErrorMessage') return 'defaultError';
      return key;
    },
  } as any;

  beforeEach(() => {
    (global as any).XMLHttpRequest = MockXHR as any;
    (MockXHR as any).instances = [];
    cookieJar['XSRF-TOKEN'] = '';
    (FileService as any).instance = undefined;
  });

  it('returns base64 preview when displayFilePreview is enabled', async () => {
    const fs = new FileService({
      displayFilePreview: true, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    (global as any).FileReader = class {
      onload: any;

      onerror: any;

      readAsDataURL() { this.onload({ target: { result: 'data:mock' } }); }
    };
    const file = new Blob(['x'], { type: 'image/png' }) as any;
    const res: any = await fs.uploadFile(
      null,
      file,
      'img.png',
      '',
      null,
      'https://u',
      undefined,
      'file',
      null,
      null,
      null,
      undefined,
    );
    expect(res.storage).toBe('base64');
    expect(res.name).toBe('img.png');
    expect(res.url).toBe('data:mock');
    expect(res.size).toBe(file.size);
    expect(res.type).toBe('image/png');
  });

  it('uploads via XHR, sets headers and builds response url', async () => {
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(200, {}, 'https://server/uploaded');
    const file = new Blob(['x'], { type: 'text/plain' }) as any;
    const res: any = await fs.uploadFile(
      null,
      file,
      'f.txt',
      'dir',
      null,
      'https://upload',
      { withCredentials: true, timeout: 100, fileIds: ['a', 'b'] } as any,
      'file',
      null,
      null,
      null,
      undefined,
    );
    expect(res.url).toBe('https://server/uploaded/f.txt');
    const last = MockXHR.instances.at(-1);
    expect(last.headers['Accept-Language']).toBe('en');
    expect(last.headers['X-XSRF-TOKEN']).toBe('uuid-123');
    expect(last.method).toBe('POST');
    expect(last.url).toMatch(/https:\/\/upload\?baseUrl=/);
  });

  it('rejects with localized message for 413 based on response code', async () => {
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(413, { code: 'FILE_SIZE_IS_TOO_LARGE' });
    const file = new Blob(['x'], { type: 'text/plain' }) as any;
    await expect(fs.uploadFile(null, file, 'a', '', null, 'https://u', undefined, 'file', null, null, null, undefined))
      .rejects.toBe('tooBig:5MB');
  });

  it('rejects with translated messageKey for 422', async () => {
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(422, { data: { messageKey: 'customKey', messageParameters: { a: 1 } } });
    const file = new Blob(['x'], { type: 'text/plain' }) as any;
    await expect(fs.uploadFile(null, file, 'a', '', null, 'https://u', undefined, 'file', null, null, null, undefined))
      .rejects.toBe('customKey');
  });

  it('deletes file and sets headers', async () => {
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(200, {});
    const res = await fs.deleteFile({ url: 'https://del' });
    expect(res).toBe('File deleted');
    const last = MockXHR.instances.at(-1);
    expect(last.method).toBe('DELETE');
    expect(last.headers['Accept-Language']).toBe('en');
    expect(last.headers['X-XSRF-TOKEN']).toBe('uuid-123');
  });

  it('downloads private file via XHR and returns data', async () => {
    const { Formio } = await import('#web-components/components/Formio');
    (Formio as any).submissionId = 'sub1';
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(200, { data: { hello: 'world' } }, 'https://resp/file');
    const file: any = {
      private: true, data: {}, url: 'https://file', name: 'n',
    };
    const res = await fs.downloadFile(file);
    expect(res).toEqual({ hello: 'world' });
    const last = MockXHR.instances.at(-1);
    expect(last.headers['Content-Type']).toBe('application/json');
  });

  it('loads form when file is private and formId exists, appends project and form to request', async () => {
    const { Formio } = await import('#web-components/components/Formio');
    (Formio as any).formId = 'fid';
    (Formio as any).loadForm.mockResolvedValueOnce({ _id: 'f1', project: 'p1' });
    const fs = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '5MB', fileMaxTotalSize: '10MB',
    });
    setXHRDefaults(200, {}, 'https://resp/u');
    const file: any = { private: true, type: 'text/plain', size: 3 };
    const res: any = await fs.uploadFile(
      null,
      file,
      'doc.txt',
      '',
      null,
      'https://u',
      undefined,
      'file',
      null,
      null,
      null,
      undefined,
    );
    const last = MockXHR.instances.at(-1);
    expect(last.url).toMatch(/project=p1/);
    expect(last.url).toMatch(/form=f1/);
    expect(res.data).toBeDefined();
  });

  it('reuses singleton instance', () => {
    const a = new FileService({
      displayFilePreview: false, i18n, fileMaxSize: '1', fileMaxTotalSize: '2',
    });
    const b = new FileService({
      displayFilePreview: true, i18n, fileMaxSize: '3', fileMaxTotalSize: '4',
    });
    expect(a).toBe(b);
  });
});
