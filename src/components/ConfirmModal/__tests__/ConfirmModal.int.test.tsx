import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import ConfirmModal from '../ConfirmModal';

vi.mock('#web-components/components/Modal', () => ({
  __esModule: true,
  default: ({
    isPopUp,
    isOpen,
    submitText,
    cancelText,
    onOpenChange,
    onSubmit,
    classes,
    hasCloseBtn,
    title,
    children,
  }: any) => (
    <div
      data-xpath="modal"
      data-open={String(isOpen)}
      data-popup={String(isPopUp)}
      data-submit={submitText}
      data-cancel={cancelText}
      data-has-close={String(hasCloseBtn)}
      data-classes={String(!!classes)}
    >
      <div data-xpath="modal-title">{title}</div>
      <div data-xpath="modal-content">{children}</div>
      <button type="button" data-xpath="modal-submit" onClick={() => onSubmit?.()} />
      <button type="button" data-xpath="modal-open-change" onClick={() => onOpenChange?.(false)} />
    </div>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, children }: any) => (
    <span data-xpath="typography" data-variant={variant}>
      {children}
    </span>
  ),
}));

vi.mock('../components/DialogTitleConfirm', () => ({
  __esModule: true,
  default: ({ title, icon }: any) => (
    <div data-xpath="dialog-title">
      <span data-xpath="dialog-title-text">{typeof title === 'string' ? title : 'node'}</span>
      <span data-xpath="dialog-title-icon">{icon ? 'with-icon' : 'no-icon'}</span>
    </div>
  ),
}));

describe('ConfirmModal', () => {
  const baseProps = {
    isOpen: true,
    title: 'Confirm action',
    submitText: 'Submit',
    cancelText: 'Cancel',
    confirmationText: 'Are you sure?',
    onSubmit: vi.fn(),
    onOpenChange: vi.fn(),
    classes: {} as any,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders Modal with proper flags, passes title via DialogTitleConfirm and shows confirmation text', () => {
    render(<ConfirmModal {...baseProps} />);
    const modal = screen.getByTestId('modal');
    expect(modal).toHaveAttribute('data-open', 'true');
    expect(modal).toHaveAttribute('data-popup', 'true');
    expect(modal).toHaveAttribute('data-submit', 'Submit');
    expect(modal).toHaveAttribute('data-cancel', 'Cancel');
    expect(modal).toHaveAttribute('data-has-close', 'false');
    expect(modal).toHaveAttribute('data-classes', 'true');

    expect(screen.getByTestId('dialog-title')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-title-text')).toHaveTextContent('Confirm action');
    expect(screen.getByTestId('typography')).toHaveAttribute('data-variant', 'textBig');
    expect(screen.getByTestId('typography')).toHaveTextContent('Are you sure?');
  });

  it('fires onSubmit and onOpenChange through Modal', () => {
    render(<ConfirmModal {...baseProps} />);
    fireEvent.click(screen.getByTestId('modal-submit'));
    expect(baseProps.onSubmit).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByTestId('modal-open-change'));
    expect(baseProps.onOpenChange).toHaveBeenCalledWith(false);
  });

  it('passes custom icon to DialogTitleConfirm', () => {
    const icon = <i data-xpath="ico" />;
    render(<ConfirmModal {...baseProps} icon={icon} />);
    // extra case: icon is provided and should be indicated by the title component
    expect(screen.getByTestId('dialog-title-icon')).toHaveTextContent('with-icon');
  });
});
