import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { UploadedFile } from '#web-components/components/FormControls/FileUpload';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import UploadedFileItem from '../UploadedFileItem';

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/UploadedFileItem/UploadedFileItem.styles',
  () => ({
    useStyles: () => ({
      fileItem: 'fileItem',
      fileIconBlock: 'fileIconBlock',
      fileIcon: 'fileIcon',
      previewImage: 'previewImage',
      fileInfo: 'fileInfo',
      fileName: 'fileName',
      fileSize: 'fileSize',
      fileError: 'fileError',
      progressWrapper: 'progressWrapper',
      progressTrack: 'progressTrack',
      progressFill: 'progressFill',
      fileActions: 'fileActions',
      removeButton: 'removeButton',
      deleteIcon: 'deleteIcon',
    }),
  }),
);

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className, title }: any) => <span className={className} title={title}>{children}</span>,
}));

vi.mock('@phosphor-icons/react', () => ({
  PaperclipIcon: ({ className }: any) => <svg className={className} data-xpath="paperclip-icon" />,
  TrashIcon: ({ className }: any) => <svg className={className} data-xpath="trash-icon" />,
  WarningCircleIcon: ({ size }: any) => <svg data-xpath="warning-icon" data-size={size} />,
  XIcon: ({ className }: any) => <svg className={className} data-xpath="x-icon" />,
}));

vi.mock('#web-components/components/FormControls/FileUpload/utils', () => ({
  formatMB: (n: number) => `${(n / (1024 * 1024)).toFixed(1)} MB`,
}));

vi.mock('@material-ui/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...actual,
    Box: ({ children, className }: any) => <div className={className}>{children}</div>,
  };
});

const t = (key?: string, opts?: Record<string, unknown>) => {
  if (!key) return '';
  if (opts) return `${key}:${JSON.stringify(opts)}`;
  return key;
};

const baseFile: UploadedFile = {
  id: 'file-1',
  name: 'document.pdf',
  size: 1024,
  type: 'application/pdf',
  status: 'done',
  progress: 100,
};

describe('UploadedFileItem', () => {
  let removeFile: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    removeFile = vi.fn();
  });

  it('renders file name', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    expect(screen.getByText('document.pdf')).toBeInTheDocument();
  });

  it('truncates file name longer than 160 characters with ellipsis', () => {
    const longName = `${'a'.repeat(160)}.pdf`;
    const file = { ...baseFile, name: longName };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByText(`${'a'.repeat(160)}...`)).toBeInTheDocument();
  });

  it('displays full name in title attribute for long file names', () => {
    const longName = `${'a'.repeat(160)}.pdf`;
    const file = { ...baseFile, name: longName };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByTitle(longName)).toBeInTheDocument();
  });

  it('renders PaperclipIcon when no previewUrl', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    expect(screen.getByTestId('paperclip-icon')).toBeInTheDocument();
  });

  it('renders preview image when previewUrl provided', () => {
    const file = { ...baseFile, previewUrl: 'blob:preview' };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', 'blob:preview');
    expect(img).toHaveAttribute('alt', 'document.pdf');
  });

  it('shows file size in MB for done status', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    expect(screen.getByText('0.0 MB')).toBeInTheDocument();
  });

  it('shows TrashIcon for done status', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    expect(screen.getByTestId('trash-icon')).toBeInTheDocument();
  });

  it('shows queued label for pending status', () => {
    const file = { ...baseFile, status: 'pending' as const, progress: 0 };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByText('fileUpload.queued')).toBeInTheDocument();
  });

  it('shows XIcon for pending status', () => {
    const file = { ...baseFile, status: 'pending' as const, progress: 0 };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByTestId('x-icon')).toBeInTheDocument();
  });

  it('shows progress bar for uploading status', () => {
    const file = { ...baseFile, status: 'uploading' as const, progress: 60 };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toHaveAttribute('aria-valuenow', '60');
    expect(progressbar).toHaveAttribute('aria-valuemin', '0');
    expect(progressbar).toHaveAttribute('aria-valuemax', '100');
  });

  it('shows error message for error status with error.key', () => {
    const file = {
      ...baseFile,
      status: 'error' as const,
      progress: 0,
      error: { key: 'fileUpload.uploadFailed' },
    };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByText('fileUpload.uploadFailed')).toBeInTheDocument();
  });

  it('translates an error key with its params', () => {
    const file = {
      ...baseFile,
      status: 'error' as const,
      progress: 0,
      error: { key: 'fileUpload.errors.exceedsPerFileLimit', params: { size: '20 MB' } },
    };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByText('fileUpload.errors.exceedsPerFileLimit:{"size":"20 MB"}')).toBeInTheDocument();
  });

  it('shows fallback error text for error status without error.key', () => {
    const file = { ...baseFile, status: 'error' as const, progress: 0 };
    render(<UploadedFileItem t={t} file={file} removeFile={removeFile} />);
    expect(screen.getByText('fileUpload.uploadFailed')).toBeInTheDocument();
  });

  it('calls removeFile with file id on remove button click', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(removeFile).toHaveBeenCalledWith('file-1');
  });

  it('has accessible aria-label on remove button', () => {
    render(<UploadedFileItem t={t} file={baseFile} removeFile={removeFile} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute(
      'aria-label',
      'fileUpload.removeFileAriaLabel:{"name":"document.pdf"}',
    );
  });
});