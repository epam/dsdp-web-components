import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import FileUploadFooter from '../FileUploadFooter';

vi.mock('../FileUploadFooter.styles', () => ({
  useStyles: () => ({
    footer: 'footer',
    hint: 'hint',
    hintIcon: 'hintIcon',
    error: 'error',
    errorIcon: 'errorIcon',
  }),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children, className }: any) => (
    <span className={className}>{children}</span>
  ),
}));

vi.mock('@phosphor-icons/react', () => ({
  InfoIcon: ({ className }: any) => <svg className={className} data-xpath="info-icon" />,
  WarningCircleIcon: ({ className }: any) => <svg className={className} data-xpath="warning-icon" />,
}));

const t = (key?: string, opts?: Record<string, unknown>) => {
  if (!key) return '';
  if (opts) return `${key}:${JSON.stringify(opts)}`;
  return key;
};

describe('FileUploadFooter', () => {
  it('renders nothing visible when no hintText and no error', () => {
    const { container } = render(
      <FileUploadFooter t={t} displayedError={null} />,
    );
    expect(screen.queryByTestId('info-icon')).toBeNull();
    expect(screen.queryByTestId('warning-icon')).toBeNull();
  });

  it('renders hint text when hintText provided', () => {
    render(
      <FileUploadFooter t={t} displayedError={null} hintText="fileUpload.hint" maxFiles={5} maxTotalSize="20MB" />,
    );
    expect(screen.getByTestId('info-icon')).toBeInTheDocument();
    expect(screen.getByText(/fileUpload.hint/)).toBeInTheDocument();
  });

  it('passes maxFiles and maxTotalSize to t()', () => {
    render(
      <FileUploadFooter t={t} displayedError={null} hintText="fileUpload.hint" maxFiles={3} maxTotalSize="10MB" />,
    );
    expect(screen.getByText('fileUpload.hint:{"maxFiles":3,"maxTotalSize":"10MB"}')).toBeInTheDocument();
  });

  it('renders error when displayedError provided', () => {
    render(
      <FileUploadFooter t={t} displayedError="Something went wrong" />,
    );
    expect(screen.getByTestId('warning-icon')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders both hint and error simultaneously', () => {
    render(
      <FileUploadFooter t={t} displayedError="Error!" hintText="Hint!" />,
    );
    expect(screen.getByTestId('info-icon')).toBeInTheDocument();
    expect(screen.getByTestId('warning-icon')).toBeInTheDocument();
    expect(screen.getByText(/Hint!/)).toBeInTheDocument();
    expect(screen.getByText('Error!')).toBeInTheDocument();
  });
});