import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import FileUpload from '../FileUpload';

vi.mock('../FileUpload.styles', () => ({
  __esModule: true,
  default: () => ({ root: 'root', fileList: 'fileList' }),
}));

vi.mock('@material-ui/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...actual,
    Box: ({ children }: any) => <div>{children}</div>,
    makeStyles: () => () => ({ root: 'root', fileList: 'fileList' }),
  };
});

vi.mock('clsx', () => ({ default: (...args: any[]) => args.filter(Boolean).join(' ') }));

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/FileUploadHeader',
  () => ({
    __esModule: true,
    default: ({ title, t, allowedFileExtensions }: any) => (
      <div
        data-xpath="file-upload-header"
        data-title={t(title)}
        data-extensions={allowedFileExtensions.join(',')}
      />
    ),
  }),
);

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/FileUploadFooter',
  () => ({
    __esModule: true,
    default: ({ displayedError, hintText, maxFiles, maxTotalSize }: any) => (
      <div
        data-xpath="file-upload-footer"
        data-error={displayedError || ''}
        data-hint={hintText || ''}
        data-max-files={maxFiles}
        data-max-total-size={maxTotalSize}
      />
    ),
  }),
);

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/DropArea',
  () => ({
    __esModule: true,
    default: ({ accept, multiple, handleFiles }: any) => (
      <div
        data-xpath="drop-area"
        data-accept={accept}
        data-multiple={String(multiple)}
        onClick={() => handleFiles(null)}
      />
    ),
  }),
);

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/UploadedFileItem',
  () => ({
    __esModule: true,
    default: ({ file, removeFile }: any) => (
      <div data-xpath="uploaded-file-item" data-file-id={file.id}>
        <button onClick={() => removeFile(file.id)}>remove</button>
      </div>
    ),
  }),
);

const {
  mockManagerGetFiles,
  mockManagerGetGlobalError,
  mockManagerHandleFiles,
  mockManagerRemoveFile,
  mockManagerDestroy,
} = vi.hoisted(() => ({
  mockManagerGetFiles: vi.fn(() => [] as any[]),
  mockManagerGetGlobalError: vi.fn(() => null),
  mockManagerHandleFiles: vi.fn(),
  mockManagerRemoveFile: vi.fn(),
  mockManagerDestroy: vi.fn(),
}));

vi.mock('../FileUploadManager', () => ({
  FileUploadManager: class {
    getFiles = mockManagerGetFiles;
    getGlobalError = mockManagerGetGlobalError;
    handleFiles = mockManagerHandleFiles;
    removeFile = mockManagerRemoveFile;
    destroy = mockManagerDestroy;
  },
}));

const t = (key?: string, opts?: Record<string, unknown>) => {
  if (!key) return '';
  if (opts) return `${key}:${JSON.stringify(opts)}`;
  return key;
};

describe('FileUpload', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockManagerGetFiles.mockReturnValue([]);
    mockManagerGetGlobalError.mockReturnValue(null);
  });

  it('renders header, drop area, and footer', () => {
    render(<FileUpload t={t} />);
    expect(screen.getByTestId('file-upload-header')).toBeInTheDocument();
    expect(screen.getByTestId('drop-area')).toBeInTheDocument();
    expect(screen.getByTestId('file-upload-footer')).toBeInTheDocument();
  });

  it('passes title to header', () => {
    render(<FileUpload t={t} title="fileUpload.myTitle" />);
    expect(screen.getByTestId('file-upload-header')).toHaveAttribute('data-title', 'fileUpload.myTitle');
  });

  it('passes allowedFileExtensions to header', () => {
    render(<FileUpload t={t} allowedFileExtensions={['pdf', 'png']} />);
    expect(screen.getByTestId('file-upload-header')).toHaveAttribute('data-extensions', 'pdf,png');
  });

  it('passes hintText and maxFiles and normalised maxTotalSize to footer', () => {
    render(<FileUpload t={t} hintText="fileUpload.hint" maxFiles={5} maxTotalSize="10MB" />);
    const footer = screen.getByTestId('file-upload-footer');
    expect(footer).toHaveAttribute('data-hint', 'fileUpload.hint');
    expect(footer).toHaveAttribute('data-max-files', '5');
    expect(footer).toHaveAttribute('data-max-total-size', '10 MB');
  });

  it('shows serverError in footer', () => {
    render(<FileUpload t={t} serverError="Server error occurred" />);
    expect(screen.getByTestId('file-upload-footer')).toHaveAttribute('data-error', 'Server error occurred');
  });

  it('shows translated global error in footer when no serverError', () => {
    mockManagerGetGlobalError.mockReturnValue({ key: 'fileUpload.errors.maxFiles', params: { count: 1 } });
    render(<FileUpload t={t} />);
    expect(screen.getByTestId('file-upload-footer')).toHaveAttribute(
      'data-error',
      'fileUpload.errors.maxFiles:{"count":1}',
    );
  });

  it('serverError takes precedence over global error', () => {
    mockManagerGetGlobalError.mockReturnValue({ key: 'fileUpload.errors.maxFiles', params: {} });
    render(<FileUpload t={t} serverError="Override" />);
    expect(screen.getByTestId('file-upload-footer')).toHaveAttribute('data-error', 'Override');
  });

  it('renders uploaded file items when files present', () => {
    mockManagerGetFiles.mockReturnValue([
      { id: 'f1', name: 'a.pdf', size: 100, type: 'application/pdf', status: 'done', progress: 100 },
      { id: 'f2', name: 'b.pdf', size: 200, type: 'application/pdf', status: 'done', progress: 100 },
    ]);
    render(<FileUpload t={t} maxFiles={3} />);
    expect(screen.getAllByTestId('uploaded-file-item')).toHaveLength(2);
  });

  it('hides drop area when file count equals maxFiles', () => {
    mockManagerGetFiles.mockReturnValue([
      { id: 'f1', name: 'a.pdf', size: 100, type: 'application/pdf', status: 'done', progress: 100 },
    ]);
    render(<FileUpload t={t} maxFiles={1} />);
    expect(screen.queryByTestId('drop-area')).toBeNull();
  });

  it('shows drop area when file count is less than maxFiles', () => {
    mockManagerGetFiles.mockReturnValue([]);
    render(<FileUpload t={t} maxFiles={2} />);
    expect(screen.getByTestId('drop-area')).toBeInTheDocument();
  });

  it('passes accept string to drop area', () => {
    render(<FileUpload t={t} allowedFileExtensions={['pdf', 'jpg']} />);
    expect(screen.getByTestId('drop-area')).toHaveAttribute('data-accept', '.pdf,.jpg');
  });

  it('passes multiple prop to drop area', () => {
    render(<FileUpload t={t} multiple />);
    expect(screen.getByTestId('drop-area')).toHaveAttribute('data-multiple', 'true');
  });

  it('calls manager.destroy on unmount', () => {
    const { unmount } = render(<FileUpload t={t} />);
    unmount();
    expect(mockManagerDestroy).toHaveBeenCalled();
  });
});