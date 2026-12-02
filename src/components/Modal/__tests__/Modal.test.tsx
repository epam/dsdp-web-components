import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import Modal from '../Modal';

const classes = {} as never;

const baseProps = {
  classes,
  width: 'desktopS' as never,
  isOpen: true,
  onOpenChange: vi.fn(),
};

describe('Modal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the title and children when open', () => {
    render(
      <Modal {...baseProps} title="Modal title">
        <div data-xpath="modal-child" />
      </Modal>,
    );
    expect(screen.getByText('Modal title')).toBeInTheDocument();
    expect(screen.getByTestId('modal-child')).toBeInTheDocument();
  });

  it('renders nothing when closed', () => {
    render(
      <Modal {...baseProps} isOpen={false} title="Hidden">
        <div data-xpath="modal-child" />
      </Modal>,
    );
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });

  it('closes via the header close button and calls onClose', () => {
    const onOpenChange = vi.fn();
    const onClose = vi.fn();
    render(
      <Modal {...baseProps} onOpenChange={onOpenChange} onClose={onClose} hasCloseBtn>
        content
      </Modal>,
    );
    fireEvent.click(screen.getByLabelText('close'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onClose).toHaveBeenCalled();
  });

  it('renders a medium close button for narrow widths', () => {
    render(
      <Modal {...baseProps} width={'xs' as never} hasCloseBtn>
        content
      </Modal>,
    );
    expect(screen.getByLabelText('close')).toBeInTheDocument();
  });

  it('fires onSubmit from the submit button and closes from the cancel button', () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn();
    render(
      <Modal {...baseProps} onOpenChange={onOpenChange} onSubmit={onSubmit} submitText="Save" cancelText="Cancel">
        content
      </Modal>,
    );
    fireEvent.click(screen.getByText('Save'));
    expect(onSubmit).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Cancel'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('renders no action buttons without submit or cancel text', () => {
    render(
      <Modal {...baseProps}>
        content
      </Modal>,
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('closes on backdrop interaction by default', () => {
    const onOpenChange = vi.fn();
    render(
      <Modal {...baseProps} onOpenChange={onOpenChange}>
        content
      </Modal>,
    );
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('ignores backdrop interaction when disableBackdropClick is set', () => {
    const onOpenChange = vi.fn();
    render(
      <Modal {...baseProps} onOpenChange={onOpenChange} disableBackdropClick>
        content
      </Modal>,
    );
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('renders an icon block when provided', () => {
    render(
      <Modal {...baseProps} icon={<i data-xpath="modal-icon" />}>
        content
      </Modal>,
    );
    expect(screen.getByTestId('modal-icon')).toBeInTheDocument();
  });
});
