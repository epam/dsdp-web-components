import Cookies from 'js-cookie';
import { v4 as uuidv4 } from 'uuid';
import accepts from 'attr-accept';
import { formatBytes } from '#web-components/components/FormControls/FileUpload/utils';
import { TranslationRef, UploadedFile } from './types';

export interface FileUploadManagerConfig {
  accept: string;
  multiple: boolean;
  maxFiles?: number;
  maxFileSize?: number;
  maxTotalSize: number;
  endpoint?: string;
  /**
   * When false, removing a successfully uploaded file does not send a DELETE request.
   * Defaults to true.
   */
  hasDeleteIntegration?: boolean;
  /**
   * Extracts the server-assigned file ID from the upload response.
   * Defaults to reading the top-level `id` field.
   * Override when the server uses a different field name or nests the ID.
   */
  getDeleteId?: (response: unknown) => string | undefined;
  withCredentials?: boolean;
  /**
   * Name of the CSRF cookie/header to use with XHR uploads.
   * Defaults to 'XSRF-TOKEN'. Pass an empty string to disable CSRF handling.
   */
  csrfCookieName?: string;
  /** Called with the file id when removal is requested. */
  onFileRemove?: (id: string) => void;
  /** Called when a file has been uploaded successfully. Response is the parsed server JSON. */
  onUploadSuccess?: (id: string, file: File, response: unknown) => void;
  /** Called when a file upload fails. */
  onUploadError?: (file: File, status: number, responseText: string) => void;
  /** Called whenever the file list changes. */
  onFilesChange?: (files: UploadedFile[]) => void;
  /** Internal hook for React to trigger re-renders on state changes. */
  onStateChange?: () => void;
}

export class FileUploadManager {
  private config: FileUploadManagerConfig;

  private fileList: UploadedFile[] = [];

  private error: TranslationRef | null = null;

  private xhrMap = new Map<string, XMLHttpRequest>();

  private uploadQueue: Array<{ id: string; file: File }> = [];

  private previewUrlMap = new Map<string, string>();

  private serverIdMap = new Map<string, string>();

  private deleteXhrSet = new Set<XMLHttpRequest>();

  constructor(config: FileUploadManagerConfig) {
    this.config = config;
  }

  getFiles(): UploadedFile[] {
    return this.fileList;
  }

  getGlobalError(): TranslationRef | null {
    return this.error;
  }

  /** Sync mutable config (call on every React render to avoid stale closures). */
  updateConfig(config: Omit<FileUploadManagerConfig, 'onStateChange'>): void {
    this.config = { ...this.config, ...config };
  }

  handleFiles(incoming: FileList | null): void {
    if (!incoming || incoming.length === 0) return;

    this.error = null;

    const {
      accept, multiple, maxFiles, maxFileSize, maxTotalSize,
    } = this.config;

    const list = multiple ? Array.from(incoming) : [incoming[0]];
    const localMaxFiles = multiple && maxFiles ? maxFiles : 1;
    const existingCount = multiple ? this.fileList.length : 0;

    if (existingCount + list.length > localMaxFiles) {
      list.forEach((file) => {
        this.addFileError(file, { key: 'fileUpload.errors.maxFiles', params: { count: localMaxFiles } }, multiple);
      });
      this.notifyChange();
      return;
    }

    const existingSize = multiple ? this.fileList.reduce((s, f) => s + f.size, 0) : 0;

    const shouldCheckTotalSize = list.length >= 2 || !!this.fileList.length;
    const allIncomingSize = list.reduce((s, f) => s + f.size, 0);
    if (shouldCheckTotalSize && existingSize + allIncomingSize > maxTotalSize) {
      list.forEach((file) => {
        this.addFileError(
          file,
          { key: 'fileUpload.errors.exceedsTotalSize', params: { size: formatBytes(maxTotalSize) } },
          multiple,
        );
      });
      this.notifyChange();
      return;
    }

    const accepted: File[] = [];

    list.forEach((file) => {
      if (this.fileList.some((f) => f.name === file.name)) {
        this.addFileError(file, { key: 'fileUpload.errors.alreadyAdded', params: { name: file.name } }, multiple);
        return;
      }
      if (!accepts(file, accept)) {
        this.addFileError(file, { key: 'fileUpload.errors.notAcceptedType' }, multiple);
        return;
      }
      if (file.size === 0) {
        this.addFileError(file, { key: 'fileUpload.errors.emptyFile' }, multiple);
        return;
      }
      const perFileLimit = maxFileSize ?? maxTotalSize;
      if (perFileLimit && file.size > perFileLimit) {
        this.addFileError(
          file,
          { key: 'fileUpload.errors.exceedsPerFileLimit', params: { size: formatBytes(perFileLimit) } },
          multiple,
        );
        return;
      }
      accepted.push(file);
    });

    if (accepted.length === 0) {
      this.notifyChange();
      return;
    }

    accepted.forEach((file) => {
      const id = `${file.name}-${file.size}-${file.lastModified}-${uuidv4()}`;

      let previewUrl: string | undefined;
      const isImage = file.type.startsWith('image/')
        || /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name);
      if (isImage) {
        previewUrl = URL.createObjectURL(file);
        this.previewUrlMap.set(id, previewUrl);
      }

      const status = this.config.endpoint ? 'pending' : 'uploading';
      const entry: UploadedFile = {
        id, name: file.name, size: file.size, type: file.type, status, progress: 0, previewUrl,
      };
      this.fileList = multiple ? [...this.fileList, entry] : [entry];

      if (this.config.endpoint) {
        this.uploadQueue.push({ id, file });
      }
    });

    if (this.config.endpoint) {
      this.processNextInQueue();
    }

    this.notifyChange();
  }

  removeFile(id: string): void {
    const xhr = this.xhrMap.get(id);
    if (xhr) {
      xhr.abort();
    }

    const file = this.fileList.find((f) => f.id === id);
    if (file?.status === 'done' && this.config.endpoint && this.config.hasDeleteIntegration !== false) {
      const serverId = this.serverIdMap.get(id);
      if (serverId) {
        this.performDelete(serverId);
      } else {
        // eslint-disable-next-line no-console
        console.warn(
          '[FileUploadManager] endpoint is configured but no server ID was found for file',
          file.name,
          '— the upload response may not contain a top-level "id" field.',
        );
      }
    }

    const previewUrl = this.previewUrlMap.get(id);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      this.previewUrlMap.delete(id);
    }

    this.serverIdMap.delete(id);
    this.uploadQueue = this.uploadQueue.filter((item) => item.id !== id);
    this.fileList = this.fileList.filter((f) => f.id !== id);
    this.notifyChange();
    this.config.onFileRemove?.(id);
  }

  /** Release all in-flight XHR requests. Call on a component unmounted. */
  destroy(): void {
    this.xhrMap.forEach((xhr) => xhr.abort());
    this.xhrMap.clear();
    this.deleteXhrSet.forEach((xhr) => xhr.abort());
    this.deleteXhrSet.clear();
    this.previewUrlMap.forEach((url) => URL.revokeObjectURL(url));
    this.previewUrlMap.clear();
    this.serverIdMap.clear();
    this.uploadQueue = [];
  }

  private addFileError(file: File, error: TranslationRef, multiple: boolean): void {
    const id = `${file.name}-${file.size}-${file.lastModified}-${uuidv4()}`;
    const entry: UploadedFile = {
      id,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'error',
      progress: 0,
      error,
    };
    this.fileList = multiple ? [...this.fileList, entry] : [entry];
  }

  private performDelete(serverId: string): void {
    const { endpoint, withCredentials } = this.config;
    if (!endpoint) return;

    const xhr = new XMLHttpRequest();
    this.deleteXhrSet.add(xhr);

    if (withCredentials) xhr.withCredentials = true;

    xhr.addEventListener('loadend', () => {
      this.deleteXhrSet.delete(xhr);
    });

    xhr.open('DELETE', `${endpoint}/${serverId}`);

    const headers = this.buildCsrfHeaders();
    Object.entries(headers).forEach(([key, value]) => xhr.setRequestHeader(key, value));

    xhr.send();
  }

  private processNextInQueue(): void {
    if (this.xhrMap.size > 0) return;
    const next = this.uploadQueue.shift();
    if (!next) return;
    this.fileList = this.fileList.map((f) => (f.id === next.id ? { ...f, status: 'uploading' } : f));
    this.uploadFile(next.id, next.file);
    this.notifyChange();
  }

  private uploadFile(id: string, file: File): void {
    const { endpoint, withCredentials } = this.config;
    if (!endpoint) return;

    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();
    this.xhrMap.set(id, xhr);

    if (withCredentials) xhr.withCredentials = true;

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        this.fileList = this.fileList.map((f) => (f.id === id ? { ...f, progress } : f));
        this.notifyChange();
      }
    });

    xhr.addEventListener('load', () => {
      this.xhrMap.delete(id);
      if (xhr.status >= 200 && xhr.status < 300) {
        let response: unknown;
        try { response = JSON.parse(xhr.responseText); } catch { response = xhr.responseText; }
        if (response && typeof response === 'object' && 'id' in response) {
          this.serverIdMap.set(id, String((response as Record<string, unknown>).id));
        }
        this.fileList = this.fileList.map((f) => (f.id === id ? { ...f, status: 'done', progress: 100 } : f));
        this.notifyChange();
        this.config.onUploadSuccess?.(id, file, response);
      } else {
        this.fileList = this.fileList.map((f) => (f.id === id ? {
          ...f, status: 'error', progress: 0, error: { key: 'fileUpload.uploadFailed' },
        } : f));
        this.notifyChange();
        this.config.onUploadError?.(file, xhr.status, xhr.responseText);
      }
      this.processNextInQueue();
    });

    xhr.addEventListener('error', () => {
      this.xhrMap.delete(id);
      this.fileList = this.fileList.map((f) => (f.id === id ? {
        ...f, status: 'error', progress: 0, error: { key: 'fileUpload.uploadFailed' },
      } : f));
      this.notifyChange();
      this.config.onUploadError?.(file, xhr.status, xhr.responseText);
      this.processNextInQueue();
    });

    xhr.addEventListener('abort', () => {
      this.xhrMap.delete(id);
      this.processNextInQueue();
    });

    xhr.open('POST', endpoint);

    const headers = this.buildCsrfHeaders();
    Object.entries(headers).forEach(([key, value]) => xhr.setRequestHeader(key, value));

    xhr.send(formData);
  }

  private buildCsrfHeaders(): Record<string, string> {
    const cookieName = this.config.csrfCookieName ?? 'XSRF-TOKEN';
    if (!cookieName) return {};
    const token = Cookies.get(cookieName);
    return token ? { [`X-${cookieName}`]: token } : {};
  }

  private notifyChange(): void {
    this.config.onStateChange?.();
    this.config.onFilesChange?.(this.fileList);
  }
}
