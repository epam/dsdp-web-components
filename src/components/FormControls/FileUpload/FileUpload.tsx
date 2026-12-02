import React, {
  useEffect, useMemo, useReducer, useRef,
} from 'react';
import { Box, makeStyles } from '@material-ui/core';
import clsx from 'clsx';
import { UploadedFile } from '#web-components/components/FormControls/FileUpload/types';
import { formatBytes, parseFileSize } from '#web-components/components/FormControls/FileUpload/utils';
import FileUploadHeader from '#web-components/components/FormControls/FileUpload/components/FileUploadHeader';
import FileUploadFooter from '#web-components/components/FormControls/FileUpload/components/FileUploadFooter';
import DropArea from '#web-components/components/FormControls/FileUpload/components/DropArea';
import UploadedFileItem from '#web-components/components/FormControls/FileUpload/components/UploadedFileItem';
import { FileUploadManager } from './FileUploadManager';
import styles from './FileUpload.styles';

const useStyles = makeStyles(styles, { name: 'FileUpload' });

export interface FileUploadProps {
  t: (key?: string, options?: Record<string, unknown>) => string
  /** Translation key for the component title. */
  title?: string
  multiple?: boolean
  maxFiles?: number
  allowedFileExtensions?: string[]
  maxTotalSize?: string
  maxFileSize?: number
  className?: string
  /** Translation key to display in the hint section below the file component. */
  hintText?: string
  /** Endpoint URL used for both POST uploads and DELETE requests. */
  endpoint?: string
  /**
   * When false, removing a successfully uploaded file does not send a DELETE request.
   * Defaults to true.
   */
  hasDeleteIntegration?: boolean
  /** Send cookies with XHR (sets withCredentials). */
  withCredentials?: boolean
  /**
   * Name of the CSRF cookie/header used when uploading.
   * Defaults to 'XSRF-TOKEN'. Pass an empty string to disable CSRF handling.
   */
  csrfCookieName?: string
  /** Placeholder for future download support. */
  downloadEndpoint?: string
  /** Called when a file has been successfully uploaded. Response is the parsed server JSON. */
  onUploadSuccess?: (id: string, file: File, response: unknown) => void
  /** Called when a file upload fails. */
  onUploadError?: (file: File, status: number, responseText: string) => void
  /** Called with the file id when the user clicks remove. */
  onFileRemove?: (id: string) => void
  /** Called whenever the file list changes. Useful for tracking file count. */
  onFilesChange?: (files: UploadedFile[]) => void
  /** Server-side error message to display in the footer. */
  serverError?: string;
}

function FileUpload({
  t,
  title = 'fileUpload.title',
  multiple = false,
  maxFiles = 1,
  allowedFileExtensions = [],
  maxTotalSize = '20MB',
  maxFileSize,
  className,
  hintText,
  endpoint,
  hasDeleteIntegration,
  withCredentials,
  csrfCookieName,
  onUploadSuccess,
  onUploadError,
  onFileRemove,
  onFilesChange,
  serverError,
  downloadEndpoint: _downloadEndpoint,
}: Readonly<FileUploadProps>) {
  const classes = useStyles();
  const [, forceUpdate] = useReducer((n: number) => n + 1, 0);

  const accept = useMemo(() => allowedFileExtensions.map((ext) => `.${ext}`).join(','), [allowedFileExtensions]);

  const maxTotalSizeLabel = useMemo(() => formatBytes(parseFileSize(maxTotalSize)), [maxTotalSize]);

  const managerRef = useRef<FileUploadManager | null>(null);
  if (!managerRef.current) {
    managerRef.current = new FileUploadManager({
      accept,
      multiple,
      maxFiles,
      maxFileSize,
      maxTotalSize: parseFileSize(maxTotalSize),
      endpoint,
      hasDeleteIntegration,
      withCredentials,
      csrfCookieName,
      onFileRemove,
      onUploadSuccess,
      onUploadError,
      onFilesChange,
      onStateChange: forceUpdate,
    });
  }

  const manager = managerRef.current;

  useEffect(() => () => manager.destroy(), [manager]);

  const displayFiles = manager.getFiles();
  const globalError = manager.getGlobalError();
  const translatedGlobalError = globalError ? t(globalError.key, globalError.params) : null;
  const displayedError = serverError || translatedGlobalError;
  const isUploading = displayFiles.some((f) => f.status === 'pending' || f.status === 'uploading');

  return (
    <section className={clsx(classes.root, className)}>
      <FileUploadHeader
        t={t}
        title={title}
        allowedFileExtensions={allowedFileExtensions}
        maxFiles={maxFiles}
        maxTotalSize={maxTotalSizeLabel}
      />

      <Box>
        {displayFiles.length > 0 && (
          <ul className={classes.fileList}>
            {displayFiles.map((file) => (
              <li key={file.id}>
                <UploadedFileItem t={t} file={file} removeFile={(id) => manager.removeFile(id)} />
              </li>
            ))}
          </ul>
        )}

        {displayFiles.length < maxFiles && (
          <DropArea
            t={t}
            accept={accept}
            multiple={multiple}
            disabled={isUploading}
            handleFiles={(file) => manager.handleFiles(file)}
          />
        ) }
      </Box>

      <FileUploadFooter
        t={t}
        hintText={hintText}
        displayedError={displayedError}
        maxFiles={maxFiles}
        maxTotalSize={maxTotalSizeLabel}
      />
    </section>
  );
}

export default FileUpload;
