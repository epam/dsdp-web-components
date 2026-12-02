import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import FileUploadHeader from '../FileUploadHeader';

vi.mock('../FileUploadHeader.styles', () => ({
  useStyles: () => ({
    header: 'header',
    title: 'title',
    helpIconWrapper: 'helpIconWrapper',
    helpIcon: 'helpIcon',
  }),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className }: any) => (
    <span className={className}>{children}</span>
  ),
}));

vi.mock('@phosphor-icons/react', () => ({
  QuestionIcon: ({ className, ...rest }: any) => (
    <svg className={className} data-xpath="question-icon" {...rest} />
  ),
}));

vi.mock('#web-components/index', () => ({
  Tooltip: ({ title, children }: any) => (
    <span data-xpath="tooltip" data-title={title}>{children}</span>
  ),
}));

const t = (key?: string, opts?: Record<string, unknown>) => {
  if (!key) return '';
  if (opts) return `${key}:${JSON.stringify(opts)}`;
  return key;
};

describe('FileUploadHeader', () => {
  it('renders the translated title', () => {
    render(
      <FileUploadHeader t={t} title="fileUpload.title" allowedFileExtensions={[]} />,
    );
    expect(screen.getByText('fileUpload.title')).toBeInTheDocument();
  });

  it('renders plain QuestionIcon (no tooltip) when no extensions', () => {
    render(
      <FileUploadHeader t={t} title="fileUpload.title" allowedFileExtensions={[]} />,
    );
    expect(screen.queryByTestId('tooltip')).toBeNull();
    expect(screen.getByTestId('question-icon')).toBeInTheDocument();
  });

  it('renders Tooltip with restrictions when allowedFileExtensions provided', () => {
    render(
      <FileUploadHeader
        t={t}
        title="fileUpload.title"
        allowedFileExtensions={['pdf', 'png']}
        maxFiles={5}
        maxTotalSize="20 MB"
      />,
    );
    const tooltip = screen.getByTestId('tooltip');
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveAttribute(
      'data-title',
      'fileUpload.restrictionsTooltip:{"maxFiles":5,"maxTotalSize":"20 MB","extensions":"pdf, png"}',
    );
  });

  it('renders single extension correctly in tooltip', () => {
    render(
      <FileUploadHeader
        t={t}
        title="fileUpload.title"
        allowedFileExtensions={['jpg']}
        maxFiles={1}
        maxTotalSize="20 MB"
      />,
    );
    const tooltip = screen.getByTestId('tooltip');
    expect(tooltip).toHaveAttribute(
      'data-title',
      'fileUpload.restrictionsTooltip:{"maxFiles":1,"maxTotalSize":"20 MB","extensions":"jpg"}',
    );
  });
});