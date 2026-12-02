// disable due to original formio.js code style is using such patterns
/* eslint-disable no-param-reassign */
import { ReactComponent, Components } from '#web-components/components/Formio';
import { uniqueName } from 'formiojs/utils/utils';
import fileProcessor from 'formiojs/providers/processor/fileProcessor';

import { renderLabelTemplate } from '#web-components/utils';

import type FileService from '#web-components/components/Form/FileService';
import settingsForm from './CustomFormioFileSettings';
import { COMPONENT_CLASSES } from '../../constants';
import { modifySelectRowData } from '../../utils';

type FileStatus = {
  abort: () => null;
  message?: string;
  name: string;
  originalName: string;
  size: number;
  status?: string;
  hash?: string;
  progress?: unknown;
};

type UploadDetails = {
  file: File,
  processedFile: File | null,
  fileName: string,
  dir: string,
  url: string | string[],
  fileKey: string,
};

type FileInfo = {
  originalName: string;
  name: string;
};

const FileComponent = Components.components.file;

class CustomFile extends FileComponent {
  static readonly editForm = settingsForm;

  private statuses: Array<FileStatus> = [];

  private fileDropHidden: boolean;

  constructor(component: Record<string, unknown>, options: Record<string, unknown>, data: Record<string, unknown>) {
    super(component, options, data);
    this.component.storage = 'url';
  }

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.file, COMPONENT_CLASSES.bootstrapComponent);
    super.attach(element);
  }

  public static schema() {
    return ReactComponent.schema({
      type: 'file',
      label: 'Upload',
      key: 'file',
      image: false,
      privateDownload: false,
      imageSize: '200',
      filePattern: '*',
      uploadOnly: false,
      fileMinSize: '0MB',
      fileMinTotalSize: '0MB',
    });
  }

  private async uploadSingleFile(file: File, files: FileList, chain: unknown): Promise<unknown> {
    const fileName = uniqueName(file.name, this.component.fileNameTemplate, this.evalContext(null));
    const fileUpload: FileStatus = {
      abort: () => null,
      originalName: file.name,
      name: fileName,
      size: file.size,
      status: 'info',
      hash: '',
      message: this.t('Processing file. Please wait...'),
    };

    // Validate the file
    this.validateFileUpload(file, files, fileUpload);

    // Get file service
    const dir = this.interpolate(this.component.dir || '');
    const { fileService: fs } = this;
    const fileService = fs as FileService;
    if (!fileService) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File Service not provided.');
    }

    this.statuses.push(fileUpload);
    this.redraw();

    if (fileUpload.status !== 'error') {
      if (this.component.privateDownload) {
        // eslint-disable-next-line no-param-reassign
        file.private = true;
      }

      const { storage, options = {} } = this.component;
      const url = this.interpolate(this.component.url, { file: fileUpload }) as string | string[];
      const { groupPermissions, groupResourceId } = this.getGroupResourceInfo();
      const fileKey = this.component.fileKey || 'file';

      let processedFile: File | null = null;
      try {
        processedFile = await this.processFile(file, fileUpload);
      } catch {
        return;
      }

      fileUpload.message = this.t('Starting upload.');
      this.redraw();

      const { imageMaxWidth, imageMaxHeight, compressionQuality } = this.component;
      const compressionOptions = { imageMaxWidth, imageMaxHeight, compressionQuality };

      // eslint-disable-next-line consistent-return
      return (chain as Promise<unknown>).then(() => this.createFileUploadPromise(
        fileService,
        storage,
        options,
        groupPermissions,
        groupResourceId,
        fileUpload,
        {
          file,
          processedFile,
          fileName,
          dir,
          url,
          fileKey,
        },
        compressionOptions,
      ));
    }
  }

  private validateFileUpload(file: File, files: FileList, fileUpload: FileStatus): void {
    // Check if file with the same name is being uploaded
    const fileWithSameNameUploaded = this.dataValue.some(
      (fileStatus: FileStatus) => fileStatus.originalName === file.name,
    );
    const fileWithSameNameUploadedWithError = this.statuses.findIndex(
      (fileStatus: FileStatus) => fileStatus.originalName === file.name
        && fileStatus.status === 'error',
    );

    if (fileWithSameNameUploaded) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File with the same name is already uploaded');
    }

    if (fileWithSameNameUploadedWithError !== -1) {
      this.statuses.splice(fileWithSameNameUploadedWithError, 1);
      this.redraw();
    }

    // Check file pattern
    if (this.component.filePattern && !this.validatePattern(file, this.component.filePattern)) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File is the wrong type; it must be {{ pattern }}', {
        pattern: this.component.filePattern,
      });
    }

    // Check file minimum size
    if (this.component.fileMinSize && !this.validateMinSize(file, this.component.fileMinSize)) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File is too small; it must be at least {{ size }}', {
        size: this.component.fileMinSize,
      });
    }

    // Check file maximum size
    if (this.component.fileMaxSize && !this.validateMaxSize(file, this.component.fileMaxSize)) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File is too big; it must be at most {{ size }}', {
        size: this.component.fileMaxSize,
      });
    }

    // Check file minimum total size
    if (this.component.fileMinTotalSize
      && !this.validateMinTotalSize(Array.from(files), this.component.fileMinTotalSize)) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('Total file size is too small; it must be at least {{ size }}', {
        size: this.component.fileMinTotalSize,
      });
    }

    // Check file maximum total size
    if (this.component.fileMaxTotalSize
      && !this.validateMaxTotalSize(Array.from(files), this.component.fileMaxTotalSize)) {
      fileUpload.status = 'error';
      fileUpload.message = this.t('Total file size is too big; it must be at most {{ size }}', {
        size: this.component.fileMaxTotalSize,
      });
    }
  }

  private async processFile(file: File, fileUpload: FileStatus): Promise<File | null> {
    if (!this.root.options.fileProcessor) {
      return null;
    }

    try {
      if (this.refs?.fileProcessingLoader) {
        this.refs.fileProcessingLoader.style.display = 'block';
      }
      const fileProcessorHandler = fileProcessor(this.fileService, this.root.options.fileProcessor);
      return await fileProcessorHandler(file, this.component.properties);
    } catch {
      fileUpload.status = 'error';
      fileUpload.message = this.t('File processing has been failed.');
      this.fileDropHidden = false;
      this.redraw();
      throw new Error('File processing failed');
    } finally {
      if (this.refs.fileProcessingLoader) {
        this.refs.fileProcessingLoader.style.display = 'none';
      }
    }
  }

  private getGroupResourceInfo(): { groupKey: string | null;
    groupPermissions: Array<{ type: string; roles: string[] }>; groupResourceId: string | null } {
    let groupKey: string | null = null;
    let groupPermissions: Array<{ type: string; roles: string[] }> = [];

    // Iterate through form components to find group resource if one exists
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.root.everyComponent((element: any) => {
      if (element.component?.submissionAccess || element.component?.defaultPermission) {
        groupPermissions = !element.component.submissionAccess ? [
          {
            type: element.component.defaultPermission,
            roles: [],
          },
        ] : element.component.submissionAccess;

        groupPermissions.forEach((permission: { type: string }) => {
          groupKey = ['admin', 'write', 'create'].includes(permission.type) ? element.component.key : null;
        });
      }
    });

    // eslint-disable-next-line no-underscore-dangle
    const groupResourceId = groupKey ? this.currentForm.submission.data[groupKey]._id : null;

    return { groupKey, groupPermissions, groupResourceId };
  }

  private createFileUploadPromise(
    fileService: FileService,
    storage: string,
    options: Record<string, unknown>,
    groupPermissions: Array<{ type: string; roles: string[] }>,
    groupResourceId: string | null,
    fileUpload: FileStatus,
    uploadDetails: UploadDetails,
    compressionOptions: { imageMaxWidth?: number; imageMaxHeight?: number; compressionQuality?: number } = {},
  ): Promise<unknown> {
    const {
      file,
      processedFile,
      fileName,
      dir,
      url,
      fileKey,
    } = uploadDetails;
    const fileIds = this.getValue().map(({ data }: { data: { id: string } }) => data?.id || crypto.randomUUID());
    const filePromise = fileService.uploadFile(
      storage,
      processedFile || file,
      fileName,
      dir,
      // Progress callback
      (evt: ProgressEvent<EventTarget>) => {
        fileUpload.status = 'progress';
        // eslint-disable-next-line no-mixed-operators
        fileUpload.progress = +(100.0 * evt.loaded / evt.total);
        delete fileUpload.message;
        this.redraw();
      },
      url,
      { ...options, fileIds },
      fileKey,
      groupPermissions,
      groupResourceId,
      // Upload start callback
      () => {
        this.emit('fileUploadingStart', filePromise);
      },
      // Abort upload callback
      // eslint-disable-next-line no-return-assign
      (abort: unknown) => this.abortUpload = abort,
      compressionOptions,
      this.component.applicationId,
    ).then((fileInfo: { originalName: string }) => {
      const index = this.statuses.indexOf(fileUpload);
      if (index !== -1) {
        this.statuses.splice(index, 1);
      }
      // eslint-disable-next-line no-param-reassign
      fileInfo.originalName = file.name;
      if (!this.hasValue()) {
        this.dataValue = [];
      }
      this.dataValue.push(fileInfo);
      this.fileDropHidden = false;
      this.redraw();
      this.triggerChange();
      this.emit('fileUploadingEnd', filePromise);
    })
      .catch((response: string) => {
        fileUpload.status = 'error';
        fileUpload.message = response;
        delete fileUpload.progress;
        this.fileDropHidden = false;
        this.redraw();
        this.emit('fileUploadingEnd', filePromise);
      });

    return filePromise;
  }

  get defaultSchema() {
    return CustomFile.schema();
  }

  get emptyValue() {
    return [];
  }

  renderFileListItem(file: FileInfo): string {
    const fileName = file.originalName || file.name;
    const removeButton = this.disabled
      ? ''
      : `<i class="${this.iconClass('remove', false)}" ref="removeLink"></i>`;

    return `
      <li class="list-group-item">
        <div class="row">
          <div class="col-md-1">
            ${removeButton}
          </div>
          <div class="col-md-6">
            <img
              src=""
              ref="fileImage"
              alt="${fileName}"
              style="width:${this.component.imageSize}px"
            />
          </div>
          <div class="col-md-5">${fileName}</div>
        </div>
      </li>
    `;
  }

  renderImageFileTemplate(): string {
    const componentData = (this.data as Record<string, unknown>)[this.component.key];
    const files: FileInfo[] = Array.isArray(componentData) ? componentData : [];
    const fileItems = files.map((file) => this.renderFileListItem(file)).join('');

    return `<div>
      <ul class="list-group list-group-striped">
        <li class="list-group-item list-group-header hidden-xs hidden-sm">
          <div class="row">
            <div class="col-md-1"></div>
            <div class="col-md-6"><strong>${this.t('File Name')}</strong></div>
            <div class="col-md-5"><strong>${this.t('Name')}</strong></div>
          </div>
        </li>
        ${fileItems}
      </ul>
    </div>`;
  }

  renderTemplate(name: string, data: unknown, modeOption: never[] | undefined) {
    const hasFile = this.data
      && this.component?.key
      && ((this.data as Record<string, unknown>)[this.component.key] as string)?.length;

    if (name === 'label') {
      return renderLabelTemplate.call(this);
    }

    if (name === 'field' && hasFile && this.component.image) {
      if (this.component.multiple) {
        const commonTemplate: string = super.renderTemplate(name, data, modeOption);
        const commonTemplateIndex = commonTemplate.indexOf('<div class="fileSelector"');

        return this.renderImageFileTemplate() + commonTemplate.substring(commonTemplateIndex);
      }
      return this.renderImageFileTemplate();
    }

    return super.renderTemplate(name, data, modeOption);
  }

  checkCondition(row: Record<string, unknown>, data: Record<string, unknown>) {
    return super.checkCondition(modifySelectRowData(this.component, this.root, row), data);
  }

  // eslint-disable-next-line consistent-return, @typescript-eslint/no-explicit-any
  getFile(fileInfo: any) {
    if (this.options?.disableFileDownload) {
      // eslint-disable-next-line no-alert
      return alert('Preview is unavailable in Form Preview mode');
    }
    const { options = {} } = this.component;
    const { fileService } = this;
    if (!fileService) {
      // eslint-disable-next-line no-alert
      return alert('File Service not provided');
    }
    if (this.component.privateDownload) {
      // eslint-disable-next-line no-param-reassign
      fileInfo.private = true;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fileService.downloadFile(fileInfo, options).then((file: any) => {
      if (file) {
        // NEXT LINES ARE DIFFERENT FROM FORM.IO SOURCE
        // if (['base64', 'indexeddb'].includes(file.storage)) {
        this.download(
          fileInfo.url,
          fileInfo.originalName || fileInfo.name || fileInfo?.data?.name,
          fileInfo.type || fileInfo?.data?.type,
        );
        // }
        // else {
        //   window.open(file.url, '_blank');
        // }
        // END CHANGES THAT ARE DIFFERENT FROM FORM.IO SOURCE
      }
    })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((response: any) => {
        // Is alert the best way to do this?
        // User is expecting an immediate notification due to attempting to download a file.
        // eslint-disable-next-line no-alert
        alert(response);
      });
  }

  upload(files: FileList): void {
    // NEXT LINES ARE DIFFERENT FROM FORM.IO SOURCE
    const canUploadFiles = this.component.multiple || !this.getValue().length;
    if (!canUploadFiles) {
      return;
    }

    if (this.statuses.length) {
      this.statuses = [];
    }
    // END CHANGES THAT ARE DIFFERENT FROM FORM.IO SOURCE

    // Copy logic from parent method
    //  in order to edit nested callbacks
    // @see: https://github.com/formio/formio.js/blob/4.13.x/src/components/file/File.js#L600
    // Only allow one upload if not multiple.
    if (!this.component.multiple) {
      // eslint-disable-next-line no-param-reassign
      files = Array.prototype.slice.call(files, 0, 1) as unknown as FileList;
    }

    if (this.component.storage && files?.length) {
      this.fileDropHidden = true;

      // files is not really an array and does not have a forEach method, so fake it.
      Array.prototype.reduce.call(files, async (chain: unknown, file) => {
        return this.uploadSingleFile(file, files, chain);
      }, Promise.resolve());
    }

    // NEXT LINES ARE DIFFERENT FROM FORM.IO SOURCE
    // Fix for clearing statuses on clearing file upload
    // Fix changes between 4.12.x and 4.13.x
    // @see: https://github.com/formio/formio.js/blob/4.12.x/src/components/file/File.js#L582
    // @see: https://github.com/formio/formio.js/blob/4.13.x/src/components/file/File.js#L605
    // @see: https://github.com/formio/formio.js/blob/4.12.x/src/components/file/File.js#L697
    // @see: https://github.com/formio/formio.js/blob/4.13.x/src/components/file/File.js#L744
    if (this.fileDropHidden && this.statuses?.some((upload: { status?: unknown }) => upload?.status === 'error')) {
      this.fileDropHidden = false;
      this.redraw();
    }
    // END CHANGES THAT ARE DIFFERENT FROM FORM.IO SOURCE
  }

  deleteFile(fileInfo: Record<string, unknown>) {
    this.setPristine(false);
    super.deleteFile(fileInfo);
  }

  clearOnHide(...args: unknown[]): void {
    super.clearOnHide(...args);

    if (this.component.clearOnHide && !this.visible) {
      this.refs?.fileStatusRemove?.forEach((elem: HTMLElement) => {
        elem.click?.();
      });
    }
  }

  protected get totalDataValueSize(): number {
    return this.dataValue?.reduce((total: number, { size }: { size: number }): number => total + size, 0) ?? 0;
  }

  validateMinTotalSize(files: Array<{ size: number }>, pattern: string): boolean {
    const filesTotal: number = files?.reduce((total, { size }) => total + size, 0) ?? 0;
    return this.totalDataValueSize + filesTotal + 0.1 >= this.translateScalars(pattern);
  }

  validateMaxTotalSize(files: Array<{ size: number }>, pattern: string): boolean {
    const filesTotal: number = files?.reduce((total, { size }) => total + size, 0) ?? 0;
    return this.totalDataValueSize + filesTotal - 0.1 <= this.translateScalars(pattern);
  }

  private download(uri: string, name: string, type: string) {
    const link = document.createElement('a');
    // File urls can be relative (e.g. stored submission data pointing at "/files/x"),
    // and `new URL()` throws on those without a base — fall back to the current origin.
    const parsedUri = new URL(uri, window.location.origin);
    if (this.component.previewEnabled) {
      // The `download` attribute forces a save-as for same-origin urls regardless
      // of the response's Content-Disposition, so it must stay unset here —
      // otherwise the browser downloads the file instead of opening it inline.
      parsedUri.searchParams.set('disposition', 'inline');
      link.target = '_blank';
    } else {
      link.download = name;
      parsedUri.searchParams.set('disposition', 'attachment');
    }

    link.href = parsedUri.toString();

    link.type = type;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export default CustomFile;
