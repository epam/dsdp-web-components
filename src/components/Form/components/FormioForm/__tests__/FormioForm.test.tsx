import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import FormioForm, { propsComparator } from '../FormioForm';

const store = vi.hoisted(() => ({
  openCalls: 0,
  confirmCalls: 0,
  memorizedProps: {} as any,
}));

vi.mock('@material-ui/core/styles', () => ({
  __esModule: true,
  useTheme: () => ({ themeToken: 'mockTheme' }),
}));

vi.mock('../FormMemorized', () => ({
  __esModule: true,
  default: (props: any) => {
    store.memorizedProps = props;
    return (
      <button
        data-xpath="open-confirm"
        onClick={() => {
          store.openCalls += 1;
          props.handleOpenConfirm(
            () => { store.confirmCalls += 1; },
            store.openCalls === 1 ? 'Are you sure?' : 'Second?',
          );
        }}
      />
    );
  },
}));

vi.mock('#web-components/components/ConfirmModal', () => ({
  __esModule: true,
  default: ({
    title,
    confirmationText,
    isOpen,
    submitText,
    cancelText,
    onSubmit,
    onOpenChange,
  }: any) => (
    <div
      data-xpath="confirm-modal"
      data-title={title}
      data-text={confirmationText}
      data-open={String(!!isOpen)}
      data-submit={submitText}
      data-cancel={cancelText}
    >
      <button data-xpath="confirm" onClick={() => onSubmit?.()} />
      <button data-xpath="close" onClick={() => onOpenChange?.()} />
    </div>
  ),
}));

describe('FormioForm', () => {
  const i18n = {
    t: (key: string) => {
      if (key === 'confirmModalTitle') return 'TITLE';
      if (key === 'approve') return 'APPROVE';
      if (key === 'cancel') return 'CANCEL';
      return key;
    },
    bundle: {},
  } as any;

  beforeEach(() => {
    store.openCalls = 0;
    store.confirmCalls = 0;
    store.memorizedProps = {};
  });

  it('renders and wires confirm modal open/confirm/close with i18n strings and theme', () => {
    render(
      <FormioForm
        language="en"
        onSubmit={vi.fn()}
        i18n={i18n}
      />,
    );

    const openBtn = screen.getByTestId('open-confirm');
    const modal = screen.getByTestId('confirm-modal');

    expect(modal).toHaveAttribute('data-open', 'false');
    expect(modal).toHaveAttribute('data-title', 'TITLE');
    expect(modal).toHaveAttribute('data-submit', 'APPROVE');
    expect(modal).toHaveAttribute('data-cancel', 'CANCEL');

    expect(store.memorizedProps.theme).toEqual({ themeToken: 'mockTheme' });

    fireEvent.click(openBtn);
    expect(modal).toHaveAttribute('data-open', 'true');
    expect(modal).toHaveAttribute('data-text', 'Are you sure?');

    const confirmBtn = screen.getByTestId('confirm');
    fireEvent.click(confirmBtn);
    expect(store.confirmCalls).toBe(1);
    expect(modal).toHaveAttribute('data-open', 'false');

    // open again to verify state resets and updates
    fireEvent.click(openBtn);
    expect(modal).toHaveAttribute('data-open', 'true');
    expect(modal).toHaveAttribute('data-text', 'Second?');

    const closeBtn = screen.getByTestId('close');
    fireEvent.click(closeBtn);
    expect(modal).toHaveAttribute('data-open', 'false');
    expect(modal).toHaveAttribute('data-text', '');
  });

  it('propsComparator returns true for equal props and false when props differ', () => {
    const base = {
      language: 'en',
      onSubmit: vi.fn(),
      i18n,
    } as any;
    const same = {
      language: 'en',
      onSubmit: base.onSubmit,
      i18n,
    } as any;
    const diff = {
      language: 'de', // extra case: language differs
      onSubmit: base.onSubmit,
      i18n,
    } as any;

    expect(propsComparator(base, same)).toBe(true);
    expect(propsComparator(base, diff)).toBe(false);
  });
});
