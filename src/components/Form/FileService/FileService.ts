import { Formio } from '#web-components/components/Formio';
import Cookies from 'js-cookie';
import { v4 as uuidv4 } from 'uuid';
import { DEFAULT_MAX_FILE_SIZE } from '#web-components/components/Form/formioComponents/CustomFormioFile/CustomFormioFileSettings';
import { FormI18n } from 'types/form';

const CSRF_TOKEN = 'XSRF-TOKEN';

// FileService was developed for creating cookie with XSRF-TOKEN and then pass it to header X-XSRF-TOKEN
// code was copied from formio, source: formio.js\src\providers\storage\url.js

interface FileServiceProps {
  displayFilePreview?: boolean,
  fileMaxSize?: string,
  fileMaxTotalSize?: string,
  i18n: FormI18n;
}

export default class FileService {
  private static instance: FileService
  private displayFilePreview: boolean | undefined;
  private fileMaxSize: string | undefined  = DEFAULT_MAX_FILE_SIZE;
  private fileMaxTotalSize: string | undefined = DEFAULT_MAX_FILE_SIZE;
  private i18n: FormI18n;

  constructor({ displayFilePreview, fileMaxSize, fileMaxTotalSize, i18n }: FileServiceProps) {
    if (FileService.instance) {
      return FileService.instance;
    }

    FileService.instance = this;
    this.displayFilePreview = displayFilePreview;
    this.fileMaxSize = fileMaxSize;
    this.fileMaxTotalSize = fileMaxTotalSize;
    this.i18n = i18n;
  }

  uploadFile(
    storage: any,
    file: any,
    fileName: any,
    dir: any,
    progressCallback: ((this: XMLHttpRequest, ev: ProgressEvent<EventTarget>) => any) | null | undefined,
    url: string | string[],
    options: Record<string, unknown> | undefined,
    fileKey: any,
    groupPermissions: any,
    groupId: any,
    uploadStartCallback: any,
    abortCallback: ((arg: any) => void) | undefined,
    compressionOptions: { imageMaxWidth?: number; imageMaxHeight?: number; compressionQuality?: number; } = {},
    applicationId?: string,
  ) {
    const preparedCompressionOptions = Object.fromEntries(Object.entries(compressionOptions).filter(([_, value]) => !!value));

    const displayAsImage = () => {
      // code was copied from formio, source: formio.js\src\providers\storage\base64.js
      const reader = new FileReader();

      return new Promise((resolve, reject) => {
        reader.onload = (event) => {
          const url = event.target?.result;
          resolve({
            storage: 'base64',
            name: fileName,
            url: url,
            size: file.size,
            type: file.type,
          });
        };

        reader.onerror = () => {
          return reject(this);
        };

        reader.readAsDataURL(file);
      });
    }

    const uploadRequest = (form?: any) => {
      return this.xhrRequest(
        url,
        fileName,
        {
          baseUrl: encodeURIComponent(Formio.projectUrl),
          project: form ? form.project : '',
          form: form ? form._id : '',
        },
        {
          [fileKey]: file,
          fileName,
          dir,
          ...preparedCompressionOptions,
        },
        options,
        progressCallback,
        abortCallback,
        applicationId,
      )
        .then((response: { data: { baseUrl?: any; project?: any; form?: any; }; url: any; }) => {
        // Store the project and form url along with the metadata.
          response.data = response.data || {};
          response.data.baseUrl = Formio.projectUrl;
          response.data.project = form ? form.project : '';
          response.data.form = form ? form._id : '';
          return {
            storage: 'url',
            fileName,
            url: response.url,
            size: file.size,
            type: file.type,
            data: response.data,
          };
        });
    };

    if (this.displayFilePreview) {
      return displayAsImage();
    }

    if (file.private && Formio.formId) {
      return Formio.loadForm().then((form: any) => uploadRequest(form));
    }

    return uploadRequest();
  }

  deleteFile(fileInfo: { url: string }) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('DELETE', fileInfo.url, true);
      xhr.setRequestHeader('Accept-Language', this.i18n.language);
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve('File deleted');
        }
        else {
          reject(xhr.response || 'Unable to delete file');
        }
      };
      this.setCookieAndXhrHeader(xhr);
      xhr.send(null);
    });
  }

  downloadFile(file: { private: any; data: { submission: any; }; url: any; name: any; }) {
    if (file.private) {
      if (Formio.submissionId && file.data) {
        file.data.submission = Formio.submissionId;
      }
      return this.xhrRequest(file.url, file.name, {}, JSON.stringify(file))
        .then((response: { data: any; }) => response.data);
    }

    // Return the original as there is nothing to do.
    return Promise.resolve(file);
  }

  private xhrRequest(
    url: string | string[],
    name: any,
    query: { [x: string]: any; },
    data: any,
    options?: Record<string, unknown>,
    progressCallback?: ((this: XMLHttpRequest, ev: ProgressEvent<EventTarget>) => any) | null,
    abortCallback?: (arg: any) => void,
    applicationId?: string,
  ): any {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest() as any;
      const json = (typeof data === 'string');
      const fd = new FormData();

      if (typeof progressCallback === 'function') {
        xhr.upload.onprogress = progressCallback;
      }

      if (typeof abortCallback === 'function') {
        abortCallback(() => xhr.abort());
      }

      if (!json) {
        for (const key in data) {
          fd.append(key, data[key]);
        }
      }

      const localizedKeys: {[key: string]: string} = {
        'FILE_SIZE_IS_TOO_LARGE': this.i18n.t('File is too big; it must be at most {{ size }}', { size: this.fileMaxSize as string}),
        'BATCH_FILE_SIZE_IS_TOO_LARGE': this.i18n.t('Total file size is too big; it must be at most {{ size }}', { size: this.fileMaxTotalSize as string }),
      };

      xhr.onload = () => {
        // Need to test if xhr.response is decoded or not.
        let respData = {} as any;
        try {
          respData = (typeof xhr.response === 'string') ? JSON.parse(xhr.response) : {};
          respData = (respData && respData.data) ? respData.data : respData;
        } catch (err) {
          respData = {};
        }

        switch (true) {
          case xhr.status === 401:
            reject(this.i18n.t('unauthorizedRequest'));
            break;
          case xhr.status === 403:
            reject(this.i18n.t('taskNotAvailable'));
            break;
          case xhr.status === 404:
            reject(this.i18n.t('taskCompleted'));
            break;
          case xhr.status === 429:
            reject(this.i18n.t('errors:rateLimit.description'));
            break;
          case xhr.status === 422 || xhr.status === 415:
            reject(respData?.messageKey
              ? this.i18n.t(respData.messageKey, respData?.messageParameters)
              : (respData?.message || this.i18n.t('defaultErrorMessage')));
            break;
          case xhr.status === 413:
            const response = (typeof xhr.response === 'string') ? JSON.parse(xhr.response) : {};
            const localizedMessage = response.code ? localizedKeys[response.code] : this.i18n.t('defaultErrorMessage');
            reject(localizedMessage);
            break;
          case xhr.status >= 200 && xhr.status < 300:
            // Get the url of the file.
            let respUrl = respData.hasOwnProperty('url') ? respData.url : `${xhr.responseURL}/${name}`;

            // If they provide relative url, then prepend the url.
            if (respUrl && respUrl[0] === '/') {
              respUrl = `${url}${respUrl}`;
            }
            resolve({ url: respUrl, data: respData });
            break;
          default:
            reject(this.i18n.t('defaultErrorMessage'));
        }
      };

      xhr.onerror = () => reject(this.i18n.t('defaultErrorMessage'));
      xhr.onabort = () => reject(this.i18n.t('defaultErrorMessage'));

      let requestUrl = url + (url.indexOf('?') > -1 ? '&' : '?');
      for (const key in query) {
        requestUrl += `${key}=${query[key]}&`;
      }
      if (requestUrl[requestUrl.length - 1] === '&') {
        requestUrl = requestUrl.substring(0, requestUrl.length - 1);
      }

      xhr.open('POST', requestUrl);
      if (json) {
        xhr.setRequestHeader('Content-Type', 'application/json');
      }
      xhr.setRequestHeader('Accept-Language', this.i18n.language);
      if (applicationId) {
        xhr.setRequestHeader('Application-Id', applicationId);
      }

      // Overrides previous request props
      if (options) {
        const parsedOptions = typeof options === 'string' ? JSON.parse(options) : options;
        for (const prop in parsedOptions) {
          xhr[prop] = parsedOptions[prop];
        }
        if (options.fileIds) {
          fd.append('fileIds', (options.fileIds as string[]).join(','));
        }
      }
      // NEXT LINE IS DIFFERENT FROM FORM.IO SOURCE
      this.setCookieAndXhrHeader(xhr);
      xhr.send(json ? data : fd);
    });
  }

  private setCookieAndXhrHeader(xhr: any) {
    if (!Cookies.get(CSRF_TOKEN)) {
      Cookies.set(CSRF_TOKEN, uuidv4());
    }
    xhr.setRequestHeader(`X-${CSRF_TOKEN}`, Cookies.get(CSRF_TOKEN));
  }
}
