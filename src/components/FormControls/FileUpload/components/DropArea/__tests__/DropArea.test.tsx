import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import DropArea from '../DropArea';

const mockUseFileDragDrop = vi.hoisted(() => vi.fn());

vi.mock(
  '#web-components/components/FormControls/FileUpload/hooks/useFileDragDrop',
  () => ({ useFileDragDrop: mockUseFileDragDrop }),
);

vi.mock(
  '#web-components/components/FormControls/FileUpload/components/DropArea/DropArea.styles',
  () => ({
    useStyles: () => ({
      dropArea: 'dropArea',
      dropAreaDragging: 'dropAreaDragging',
      dropAreaIcon: 'dropAreaIcon',
      dropAreaText: 'dropAreaText',
      dropAreaLink: 'dropAreaLink',
      uploadFileIcon: 'uploadFileIcon',
    }),
  }),
);

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className, component }: any) => {
    const Tag = component || 'span';
    return <Tag className={className}>{children}</Tag>;
  },
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: ({ children, onClick }: any) => (
    <button data-xpath="upload-button" onClick={onClick}>{children}</button>
  ),
  ButtonVariants: { secondary: 'secondary' },
}));

vi.mock('@phosphor-icons/react', () => ({
  UploadSimpleIcon: ({ size, className }: any) => (
    <svg data-xpath="upload-icon" data-size={size} className={className} />
  ),
}));

const mockUseMediaQuery = vi.hoisted(() => vi.fn(() => false));

vi.mock('@material-ui/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...actual,
    Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    useMediaQuery: mockUseMediaQuery,
    useTheme: vi.fn(() => ({ breakpoints: { down: vi.fn(() => 'tabletL') } })),
  };
});

const t = (key?: string) => key ?? '';

const defaultHookReturn = {
  inputRef: { current: null },
  onInputChange: vi.fn(),
  onClick: vi.fn(),
  isDragging: false,
  onDragOver: vi.fn(),
  onDragLeave: vi.fn(),
  onKeyDown: vi.fn(),
  onDrop: vi.fn(),
};

describe('DropArea', () => {
  let handleFiles: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    handleFiles = vi.fn();
    vi.clearAllMocks();
    mockUseFileDragDrop.mockReturnValue({ ...defaultHookReturn });
  });

  describe('desktop layout', () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(false);
    });

    it('renders drop area box with role=button', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('renders upload icon with size 54', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(screen.getByTestId('upload-icon')).toHaveAttribute('data-size', '54');
    });

    it('renders drop area text keys', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(screen.getByText('fileUpload.dropAreaText')).toBeInTheDocument();
      expect(screen.getByText('fileUpload.dropAreaLink')).toBeInTheDocument();
    });

    it('renders hidden file input', () => {
      const { container } = render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(container.querySelector('input[type="file"]')).toBeInTheDocument();
    });

    it('passes accept to hidden input', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      const input = document.querySelector('input[type="file"]') as HTMLInputElement;
      expect(input.accept).toBe('.pdf');
    });

    it('passes multiple=true to hidden input', () => {
      render(<DropArea t={t} multiple accept=".pdf" handleFiles={handleFiles} />);
      const input = document.querySelector('input[type="file"]') as HTMLInputElement;
      expect(input.multiple).toBe(true);
    });

    it('passes accept=undefined when accept is empty string', () => {
      render(<DropArea t={t} multiple={false} accept="" handleFiles={handleFiles} />);
      const input = document.querySelector('input[type="file"]') as HTMLInputElement;
      expect(input.accept).toBeFalsy();
    });

    it('applies dragging class when isDragging=true', () => {
      mockUseFileDragDrop.mockReturnValue({ ...defaultHookReturn, isDragging: true });
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      const button = screen.getByRole('button');
      expect(button.className).toContain('dropAreaDragging');
    });

    it('has aria-label on drop area box', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'fileUpload.dropAreaAriaLabel');
    });

    it('calls useFileDragDrop with handleFiles wrapper', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(mockUseFileDragDrop).toHaveBeenCalledWith(
        expect.objectContaining({ handleFiles: expect.any(Function) }),
      );
    });
  });

  describe('mobile layout', () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(true);
    });

    it('renders upload button on mobile', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(screen.getByTestId('upload-button')).toBeInTheDocument();
    });

    it('renders upload text on mobile button', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(screen.getByText('fileUpload.uploadFiles')).toBeInTheDocument();
    });

    it('calls onClick from hook when mobile button clicked', () => {
      const onClick = vi.fn();
      mockUseFileDragDrop.mockReturnValue({ ...defaultHookReturn, onClick });
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      fireEvent.click(screen.getByTestId('upload-button'));
      expect(onClick).toHaveBeenCalled();
    });

    it('renders hidden file input on mobile', () => {
      render(<DropArea t={t} multiple={false} accept=".pdf" handleFiles={handleFiles} />);
      expect(document.querySelector('input[type="file"]')).toBeInTheDocument();
    });
  });
});