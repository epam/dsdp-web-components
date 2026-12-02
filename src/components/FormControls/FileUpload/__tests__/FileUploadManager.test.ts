import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import Cookies from 'js-cookie';
import { FileUploadManager, FileUploadManagerConfig } from '../FileUploadManager';
import { formatBytes } from '../utils';

vi.mock('js-cookie', () => ({
  default: { set: vi.fn(), get: vi.fn() },
}));

vi.mock('uuid', () => ({
  v4: vi.fn(() => 'test-uuid'),
}));

const mockAccepts = vi.hoisted(() => vi.fn(() => true));

vi.mock('attr-accept', () => ({
  default: mockAccepts,
}));

// Capture the last XHR instance created so tests can fire events on it
let lastXhr: MockXHR;

class MockXHR {
  status = 200;

  responseText = '{}';

  withCredentials = false;

  private listeners: Record<string, Function> = {};

  private uploadListeners: Record<string, Function> = {};

  upload = {
    addEventListener: (event: string, fn: Function) => {
      this.uploadListeners[event] = fn;
    },
  };

  addEventListener(event: string, fn: Function) {
    this.listeners[event] = fn;
  }

  abort = vi.fn();

  open = vi.fn();

  send = vi.fn();

  setRequestHeader = vi.fn();

  triggerLoad() { this.listeners.load?.(); }

  triggerError() { this.listeners.error?.(); }

  triggerAbort() { this.listeners.abort?.(); }

  triggerProgress(loaded: number, total: number, lengthComputable = true) {
    this.uploadListeners.progress?.({ lengthComputable, loaded, total });
  }
}

const createFileList = (files: File[]): FileList => files as unknown as FileList;

const createFile = (name: string, size = 100, type = 'text/plain'): File => {
  const blob = new Blob(['x'.repeat(size)], { type });
  return new File([blob], name, { type });
};

describe('FileUploadManager', () => {
  let config: FileUploadManagerConfig;
  let manager: FileUploadManager;
  const onStateChange = vi.fn();
  const onFilesChange = vi.fn();
  const onFileRemove = vi.fn();
  const onUploadSuccess = vi.fn();
  const onUploadError = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    global.URL.createObjectURL = vi.fn(() => 'blob:test-url');
    global.URL.revokeObjectURL = vi.fn();
    (global as any).XMLHttpRequest = class extends MockXHR {
      constructor() {
        super();
        lastXhr = this as unknown as MockXHR;
      }
    };

    config = {
      accept: '.pdf,.png',
      multiple: false,
      maxFiles: 3,
      maxTotalSize: 20 * 1024 * 1024,
      onStateChange,
      onFilesChange,
      onFileRemove,
      onUploadSuccess,
      onUploadError,
    };
    manager = new FileUploadManager(config);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getFiles / getGlobalError', () => {
    it('returns empty file list initially', () => {
      expect(manager.getFiles()).toEqual([]);
    });

    it('returns null error initially', () => {
      expect(manager.getGlobalError()).toBeNull();
    });
  });

  describe('updateConfig', () => {
    it('updates config so new callbacks are used', () => {
      const newOnFilesChange = vi.fn();
      manager.updateConfig({ ...config, onFilesChange: newOnFilesChange });
      manager.handleFiles(createFileList([createFile('a.pdf')]));
      expect(newOnFilesChange).toHaveBeenCalled();
      expect(onFilesChange).not.toHaveBeenCalled();
    });
  });

  describe('handleFiles', () => {
    it('does nothing when null passed', () => {
      manager.handleFiles(null);
      expect(manager.getFiles()).toEqual([]);
      expect(onStateChange).not.toHaveBeenCalled();
    });

    it('does nothing when empty array passed', () => {
      manager.handleFiles(createFileList([]));
      expect(manager.getFiles()).toHaveLength(0);
    });

    it('adds a valid file', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf', 1024)]));
      const files = manager.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].name).toBe('doc.pdf');
      expect(files[0].size).toBe(1024);
      expect(files[0].status).toBe('uploading');
    });

    it('creates a preview URL for image/png MIME type', () => {
      const imgFile = createFile('photo.png', 500, 'image/png');
      manager.handleFiles(createFileList([imgFile]));
      expect(manager.getFiles()[0].previewUrl).toBe('blob:test-url');
      expect(URL.createObjectURL).toHaveBeenCalledWith(imgFile);
    });

    it('creates preview for image detected by extension (.jpg)', () => {
      const imgFile = createFile('photo.jpg', 500, 'application/octet-stream');
      manager.handleFiles(createFileList([imgFile]));
      expect(URL.createObjectURL).toHaveBeenCalled();
    });

    it('does not create preview for non-image files', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(URL.createObjectURL).not.toHaveBeenCalled();
    });

    it('shows all batch files with inline maxFiles error when batch exceeds limit', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 1 });
      mgr.handleFiles(createFileList([createFile('first.pdf'), createFile('second.pdf')]));
      expect(mgr.getGlobalError()).toBeNull();
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      expect(files.every((f) => f.status === 'error')).toBe(true);
      expect(files.every((f) => f.error?.key === 'fileUpload.errors.maxFiles')).toBe(true);
    });

    it('shows all incoming files with inline maxFiles error when adding to already-full list', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 5 });
      mgr.handleFiles(createFileList([
        createFile('a.pdf'), createFile('b.pdf'), createFile('c.pdf'), createFile('d.pdf'),
      ]));
      mgr.handleFiles(createFileList([createFile('e.pdf'), createFile('f.pdf'), createFile('g.pdf')]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(7);
      const errorFiles = files.filter((f) => f.status === 'error');
      expect(errorFiles).toHaveLength(3);
      expect(errorFiles.every((f) => f.error?.key === 'fileUpload.errors.maxFiles')).toBe(true);
    });

    it('does not upload any files when batch exceeds limit', () => {
      const mgr = new FileUploadManager({
        ...config, multiple: true, maxFiles: 1, endpoint: '/upload',
      });
      const xhrBefore = lastXhr;
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf')]));
      expect(lastXhr).toBe(xhrBefore);
    });

    it('replaces file on second non-multiple upload (no error)', () => {
      manager.handleFiles(createFileList([createFile('first.pdf')]));
      manager.handleFiles(createFileList([createFile('second.pdf')]));
      expect(manager.getFiles()).toHaveLength(1);
      expect(manager.getFiles()[0].name).toBe('second.pdf');
    });

    it('adds duplicate file to list with inline error instead of setting global error', () => {
      manager.handleFiles(createFileList([createFile('dup.pdf')]));
      manager.handleFiles(createFileList([createFile('dup.pdf')]));
      expect(manager.getGlobalError()).toBeNull();
      const files = manager.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].status).toBe('error');
      expect(files[0].error?.key).toBe('fileUpload.errors.alreadyAdded');
      expect(files[0].error?.params).toEqual({ name: 'dup.pdf' });
    });

    it('appends duplicate error entry alongside original in multiple mode', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3 });
      mgr.handleFiles(createFileList([createFile('a.pdf')]));
      mgr.handleFiles(createFileList([createFile('a.pdf')]));
      expect(mgr.getGlobalError()).toBeNull();
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      expect(files[0].status).toBe('uploading');
      expect(files[1].status).toBe('error');
      expect(files[1].error?.key).toBe('fileUpload.errors.alreadyAdded');
      expect(files[1].error?.params).toEqual({ name: 'a.pdf' });
    });

    it('adds file with local error for non-accepted type instead of global error', () => {
      mockAccepts.mockReturnValueOnce(false);
      manager.handleFiles(createFileList([createFile('bad.exe')]));
      expect(manager.getGlobalError()).toBeNull();
      const files = manager.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].status).toBe('error');
      expect(files[0].error?.key).toBe('fileUpload.errors.notAcceptedType');
    });

    it('does not upload a file with invalid format', () => {
      mockAccepts.mockReturnValueOnce(false);
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      const xhrBefore = lastXhr;
      mgr.handleFiles(createFileList([createFile('bad.exe')]));
      expect(lastXhr).toBe(xhrBefore);
    });

    it('invalid format file within a fitting batch takes a slot in the file list', () => {
      mockAccepts.mockReturnValueOnce(false).mockReturnValue(true);
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3 });
      mgr.handleFiles(createFileList([createFile('bad.exe'), createFile('good.pdf')]));
      expect(mgr.getFiles()).toHaveLength(2);
      expect(mgr.getFiles()[0].error?.key).toBe('fileUpload.errors.notAcceptedType');
      expect(mgr.getFiles()[1].status).toBe('uploading');
    });

    it('invalid format file is removable', () => {
      mockAccepts.mockReturnValueOnce(false);
      manager.handleFiles(createFileList([createFile('bad.exe')]));
      const { id } = manager.getFiles()[0];
      manager.removeFile(id);
      expect(manager.getFiles()).toHaveLength(0);
    });

    it('handles mix of valid and invalid files in multiple mode', () => {
      mockAccepts.mockReturnValueOnce(false).mockReturnValue(true);
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3 });
      mgr.handleFiles(createFileList([createFile('bad.exe'), createFile('good.pdf')]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      const invalid = files.find((f) => f.name === 'bad.exe');
      const valid = files.find((f) => f.name === 'good.pdf');
      expect(invalid?.status).toBe('error');
      expect(invalid?.error?.key).toBe('fileUpload.errors.notAcceptedType');
      expect(valid?.status).toBe('uploading');
    });

    it('replaces existing file with invalid format file in non-multiple mode', () => {
      mockAccepts.mockReturnValueOnce(true).mockReturnValueOnce(false);
      manager.handleFiles(createFileList([createFile('first.pdf')]));
      manager.handleFiles(createFileList([createFile('bad.exe')]));
      const files = manager.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].name).toBe('bad.exe');
      expect(files[0].status).toBe('error');
    });

    it('calls onStateChange and onFilesChange after adding invalid format file', () => {
      mockAccepts.mockReturnValueOnce(false);
      manager.handleFiles(createFileList([createFile('bad.exe')]));
      expect(onStateChange).toHaveBeenCalled();
      expect(onFilesChange).toHaveBeenCalledWith(manager.getFiles());
    });

    it('adds file with inline error when it is empty', () => {
      manager.handleFiles(createFileList([createFile('empty.pdf', 0)]));
      expect(manager.getGlobalError()).toBeNull();
      const files = manager.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].status).toBe('error');
      expect(files[0].error?.key).toBe('fileUpload.errors.emptyFile');
    });

    it('does not upload an empty file', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      const xhrBefore = lastXhr;
      mgr.handleFiles(createFileList([createFile('empty.pdf', 0)]));
      expect(lastXhr).toBe(xhrBefore);
    });

    it('rejects only the empty file when mixed with a valid one', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3 });
      mgr.handleFiles(createFileList([createFile('empty.pdf', 0), createFile('good.pdf')]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      expect(files.find((f) => f.name === 'empty.pdf')?.error?.key).toBe('fileUpload.errors.emptyFile');
      expect(files.find((f) => f.name === 'good.pdf')?.status).toBe('uploading');
    });

    it('adds file with inline error when it exceeds per-file size limit', () => {
      const mgr = new FileUploadManager({ ...config, maxFileSize: 50 });
      mgr.handleFiles(createFileList([createFile('big.pdf', 100)]));
      expect(mgr.getGlobalError()).toBeNull();
      const files = mgr.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].status).toBe('error');
      expect(files[0].error?.key).toBe('fileUpload.errors.exceedsPerFileLimit');
      expect(files[0].error?.params).toEqual({ size: formatBytes(50) });
    });

    it('does not upload a file that exceeds per-file size limit', () => {
      const mgr = new FileUploadManager({ ...config, maxFileSize: 50, endpoint: '/upload' });
      const xhrBefore = lastXhr;
      mgr.handleFiles(createFileList([createFile('big.pdf', 100)]));
      expect(lastXhr).toBe(xhrBefore);
    });

    it('single file with no existing files uses exceedsPerFileLimit when it exceeds total size limit (no explicit maxFileSize)', () => {
      const mgr = new FileUploadManager({ ...config, maxTotalSize: 50 });
      mgr.handleFiles(createFileList([createFile('big.pdf', 100)]));
      expect(mgr.getGlobalError()).toBeNull();
      const files = mgr.getFiles();
      expect(files).toHaveLength(1);
      expect(files[0].status).toBe('error');
      expect(files[0].error?.key).toBe('fileUpload.errors.exceedsPerFileLimit');
      expect(files[0].error?.params).toEqual({ size: formatBytes(50) });
    });

    it('does not upload a file that exceeds total size limit', () => {
      const mgr = new FileUploadManager({ ...config, maxTotalSize: 50, endpoint: '/upload' });
      const xhrBefore = lastXhr;
      mgr.handleFiles(createFileList([createFile('big.pdf', 100)]));
      expect(lastXhr).toBe(xhrBefore);
    });

    it('marks all files in a batch with exceedsTotalSize when combined size exceeds limit', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3, maxTotalSize: 100 });
      mgr.handleFiles(createFileList([createFile('a.pdf', 70), createFile('b.pdf', 50)]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      expect(files.every((f) => f.status === 'error')).toBe(true);
      expect(files.every((f) => f.error?.key === 'fileUpload.errors.exceedsTotalSize')).toBe(true);
    });

    it('marks new file with exceedsTotalSize when adding to existing files would exceed limit', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3, maxTotalSize: 100 });
      mgr.handleFiles(createFileList([createFile('a.pdf', 80)]));
      mgr.handleFiles(createFileList([createFile('b.pdf', 30)]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(2);
      expect(files[0].status).toBe('uploading');
      expect(files[1].status).toBe('error');
      expect(files[1].error?.key).toBe('fileUpload.errors.exceedsTotalSize');
    });

    it('counts error files toward existing size, blocking further uploads until removed', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3, maxTotalSize: 100 });
      mgr.handleFiles(createFileList([createFile('a.pdf', 80), createFile('b.pdf', 40)]));
      expect(mgr.getFiles().every((f) => f.status === 'error')).toBe(true);
      mgr.handleFiles(createFileList([createFile('c.pdf', 30)]));
      const files = mgr.getFiles();
      expect(files).toHaveLength(3);
      expect(files[2].status).toBe('error');
      expect(files[2].error?.key).toBe('fileUpload.errors.exceedsTotalSize');
    });

    it('handles multiple files when multiple=true', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 3 });
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf')]));
      expect(mgr.getFiles()).toHaveLength(2);
    });

    it('shows all files with inline error when batch size exceeds maxFiles in multiple mode', () => {
      const mgr = new FileUploadManager({ ...config, multiple: true, maxFiles: 2 });
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf'), createFile('c.pdf')]));
      expect(mgr.getGlobalError()).toBeNull();
      const files = mgr.getFiles();
      expect(files).toHaveLength(3);
      expect(files.every((f) => f.status === 'error')).toBe(true);
      expect(files.every((f) => f.error?.key === 'fileUpload.errors.maxFiles')).toBe(true);
    });

    it('global error remains null across all inline-error validations', () => {
      manager.handleFiles(createFileList([createFile('dup.pdf')]));
      manager.handleFiles(createFileList([createFile('dup.pdf')]));
      expect(manager.getGlobalError()).toBeNull();
      manager.handleFiles(createFileList([createFile('other.pdf')]));
      expect(manager.getGlobalError()).toBeNull();
    });

    it('starts XHR upload when endpoint set', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(lastXhr.open).toHaveBeenCalledWith('POST', '/upload');
      expect(lastXhr.send).toHaveBeenCalled();
      expect(mgr.getFiles()[0].status).toBe('uploading');
    });

    it('queues second file while first is uploading (multiple)', () => {
      const mgr = new FileUploadManager({
        ...config, multiple: true, maxFiles: 3, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf')]));
      const statuses = mgr.getFiles().map((f) => f.status);
      expect(statuses).toContain('uploading');
      expect(statuses).toContain('pending');
    });

    it('calls onStateChange and onFilesChange after adding', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(onStateChange).toHaveBeenCalled();
      expect(onFilesChange).toHaveBeenCalledWith(manager.getFiles());
    });
  });

  describe('XHR upload events', () => {
    let uploadManager: FileUploadManager;

    beforeEach(() => {
      uploadManager = new FileUploadManager({ ...config, endpoint: '/upload' });
      uploadManager.handleFiles(createFileList([createFile('doc.pdf')]));
      vi.clearAllMocks();
    });

    it('updates progress on upload progress event (lengthComputable)', () => {
      lastXhr.triggerProgress(50, 100);
      expect(uploadManager.getFiles()[0].progress).toBe(50);
      expect(onStateChange).toHaveBeenCalled();
    });

    it('does not update progress when not lengthComputable', () => {
      const before = uploadManager.getFiles()[0].progress;
      lastXhr.triggerProgress(50, 100, false);
      expect(uploadManager.getFiles()[0].progress).toBe(before);
    });

    it('sets status done and calls onUploadSuccess on successful load', () => {
      lastXhr.triggerLoad();
      expect(uploadManager.getFiles()[0].status).toBe('done');
      expect(uploadManager.getFiles()[0].progress).toBe(100);
      expect(onUploadSuccess).toHaveBeenCalled();
    });

    it('parses JSON response body on success', () => {
      lastXhr.responseText = '{"id":"abc"}';
      lastXhr.triggerLoad();
      expect(onUploadSuccess).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(File),
        { id: 'abc' },
      );
    });

    it('falls back to raw text when response is not JSON', () => {
      lastXhr.responseText = 'OK';
      lastXhr.triggerLoad();
      expect(onUploadSuccess).toHaveBeenCalledWith(expect.any(String), expect.any(File), 'OK');
    });

    it('sets status error and calls onUploadError on non-2xx load', () => {
      lastXhr.status = 500;
      lastXhr.triggerLoad();
      const file = uploadManager.getFiles()[0];
      expect(file.status).toBe('error');
      expect(file.error?.key).toBe('fileUpload.uploadFailed');
      expect(onUploadError).toHaveBeenCalled();
    });

    it('sets status error and calls onUploadError on xhr error event', () => {
      lastXhr.triggerError();
      expect(uploadManager.getFiles()[0].status).toBe('error');
      expect(onUploadError).toHaveBeenCalled();
    });

    it('processes next queued file after abort', () => {
      const mgr = new FileUploadManager({
        ...config, multiple: true, maxFiles: 3, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf')]));
      const firstXhr = lastXhr;
      firstXhr.triggerAbort();
      // second file should now start uploading
      expect(lastXhr).not.toBe(firstXhr);
    });
  });

  describe('removeFile', () => {
    it('removes file from list', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf')]));
      const { id } = manager.getFiles()[0];
      manager.removeFile(id);
      expect(manager.getFiles()).toHaveLength(0);
    });

    it('calls onFileRemove with id', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf')]));
      const { id } = manager.getFiles()[0];
      manager.removeFile(id);
      expect(onFileRemove).toHaveBeenCalledWith(id);
    });

    it('revokes preview URL on remove', () => {
      manager.handleFiles(createFileList([createFile('photo.png', 500, 'image/png')]));
      const { id } = manager.getFiles()[0];
      manager.removeFile(id);
      expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test-url');
    });

    it('aborts in-flight XHR on remove', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      const { id } = mgr.getFiles()[0];
      const xhrToAbort = lastXhr;
      mgr.removeFile(id);
      expect(xhrToAbort.abort).toHaveBeenCalled();
    });

    it('calls onStateChange and onFilesChange after remove', () => {
      manager.handleFiles(createFileList([createFile('doc.pdf')]));
      vi.clearAllMocks();
      const { id } = manager.getFiles()[0];
      manager.removeFile(id);
      expect(onStateChange).toHaveBeenCalled();
      expect(onFilesChange).toHaveBeenCalledWith([]);
    });

    it('sends DELETE request when removing a done file with endpoint', () => {
      const mgr = new FileUploadManager({
        ...config, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      lastXhr.responseText = JSON.stringify({ id: 'server-file-id', filename: 'doc.pdf' });
      lastXhr.triggerLoad();
      const { id } = mgr.getFiles()[0];
      mgr.removeFile(id);
      expect(lastXhr.open).toHaveBeenCalledWith('DELETE', '/upload/server-file-id');
      expect(lastXhr.send).toHaveBeenCalled();
    });

    it('does not send DELETE when removing an errored file', () => {
      const mgr = new FileUploadManager({
        ...config, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      lastXhr.status = 500;
      lastXhr.triggerLoad();
      const uploadXhr = lastXhr;
      const { id } = mgr.getFiles()[0];
      mgr.removeFile(id);
      expect(uploadXhr.open).not.toHaveBeenCalledWith('DELETE', expect.any(String));
    });

    it('does not send DELETE when removing a pending file', () => {
      const mgr = new FileUploadManager({
        ...config, multiple: true, maxFiles: 3, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('a.pdf'), createFile('b.pdf')]));
      const pendingId = mgr.getFiles().find((f) => f.status === 'pending')!.id;
      const xhrBeforeRemove = lastXhr;
      mgr.removeFile(pendingId);
      expect(xhrBeforeRemove.open).not.toHaveBeenCalledWith('DELETE', expect.any(String));
    });

    it('does not send DELETE when hasDeleteIntegration is false', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload', hasDeleteIntegration: false });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      lastXhr.responseText = JSON.stringify({ id: 'server-file-id' });
      lastXhr.triggerLoad();
      const openCallsBefore = (lastXhr.open as ReturnType<typeof vi.fn>).mock.calls.length;
      const { id } = mgr.getFiles()[0];
      mgr.removeFile(id);
      expect((lastXhr.open as ReturnType<typeof vi.fn>).mock.calls.length).toBe(openCallsBefore);
    });
  });

  describe('destroy', () => {
    it('aborts all in-flight XHR requests', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      const xhrToAbort = lastXhr;
      mgr.destroy();
      expect(xhrToAbort.abort).toHaveBeenCalled();
    });

    it('aborts in-flight DELETE requests on destroy', () => {
      const mgr = new FileUploadManager({
        ...config, endpoint: '/upload',
      });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      lastXhr.responseText = JSON.stringify({ id: 'server-file-id' });
      lastXhr.triggerLoad();
      const { id } = mgr.getFiles()[0];
      mgr.removeFile(id);
      const deleteXhr = lastXhr;
      mgr.destroy();
      expect(deleteXhr.abort).toHaveBeenCalled();
    });

    it('revokes all preview URLs', () => {
      manager.handleFiles(createFileList([createFile('photo.png', 500, 'image/png')]));
      manager.destroy();
      expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test-url');
    });
  });

  describe('CSRF headers', () => {
    it('sends the existing XSRF-TOKEN cookie value as X-XSRF-TOKEN by default', () => {
      vi.mocked(Cookies.get).mockReturnValue('server-token' as never);
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(Cookies.get).toHaveBeenCalledWith('XSRF-TOKEN');
      expect(lastXhr.setRequestHeader).toHaveBeenCalledWith('X-XSRF-TOKEN', 'server-token');
    });

    it('does not overwrite the CSRF cookie', () => {
      vi.mocked(Cookies.get).mockReturnValue('server-token' as never);
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(Cookies.set).not.toHaveBeenCalled();
    });

    it('omits the CSRF header when the cookie is absent', () => {
      vi.mocked(Cookies.get).mockReturnValue(undefined as never);
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(lastXhr.setRequestHeader).not.toHaveBeenCalled();
    });

    it('sets custom CSRF header when csrfCookieName provided', () => {
      vi.mocked(Cookies.get).mockReturnValue('custom-token' as never);
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload', csrfCookieName: 'MY-CSRF' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(Cookies.get).toHaveBeenCalledWith('MY-CSRF');
      expect(lastXhr.setRequestHeader).toHaveBeenCalledWith('X-MY-CSRF', 'custom-token');
    });

    it('skips CSRF header when csrfCookieName is empty string', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload', csrfCookieName: '' });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(lastXhr.setRequestHeader).not.toHaveBeenCalled();
    });

    it('sets withCredentials=true on XHR when configured', () => {
      const mgr = new FileUploadManager({ ...config, endpoint: '/upload', withCredentials: true });
      mgr.handleFiles(createFileList([createFile('doc.pdf')]));
      expect(lastXhr.withCredentials).toBe(true);
    });
  });
});