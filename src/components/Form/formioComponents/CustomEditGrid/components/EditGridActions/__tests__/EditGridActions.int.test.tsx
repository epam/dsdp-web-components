import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '#shared/utils/testUtils';

import EditGridActions from '../EditGridActions';

// Control responsive branch
const mq = vi.hoisted(() => ({
  isLessThanTabletL: false,
}));

vi.mock('@material-ui/core', async () => {
  const actual = await vi.importActual<any>('@material-ui/core');
  return {
    ...actual,
    makeStyles:
      () => () => ({
        actionsContainer: 'actionsContainer',
        menuItem: 'menuItem',
        line: 'line',
        divider: 'divider',
        menuList: 'menuList',
      }),
    useMediaQuery: vi.fn(() => mq.isLessThanTabletL),
  };
});

vi.mock('#web-components/components/PopperButton', () => ({
  __esModule: true,
  default: ({ open, children }: any) => (
    <div data-xpath="popper" data-open={String(!!open)}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/BottomSheet', () => ({
  __esModule: true,
  default: ({ open, children }: any) => (
    <div data-xpath="bottom-sheet" data-open={String(!!open)}>
      {open ? children : null}
    </div>
  ),
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({ onLinkClick, children, rightIcon }: any) => (
    <button data-xpath="inline-button" onClick={onLinkClick}>
      {children}
      {rightIcon ? <i data-xpath="right-icon" /> : null}
    </button>
  ),
}));

vi.mock('#web-components/components/MenuList', () => ({
  __esModule: true,
  default: ({ children, className }: any) => (
    <div data-xpath="menu-list" data-class={className}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({
    onClick, disabled, children, className,
  }: any) => (
    <button
      data-xpath="menu-item"
      onClick={onClick}
      disabled={!!disabled}
      data-class={className || ''}
    >
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Icons/MenuIcon', () => ({
  __esModule: true,
  default: () => <i data-xpath="menu-icon" />,
}));

const baseProps = {
  onDeleteClick: vi.fn(),
  onEditClick: vi.fn(),
  onViewClick: vi.fn(),
  deleteButtonText: 'Delete',
  editButtonText: 'Edit',
  viewButtonText: 'View',
  drawerText: 'More',
  editButtonDisabled: false,
  deleteButtonDisabled: false,
  readOnly: false,
  hideViewButton: false,
  additionalActions: [] as Array<{ label: string; code: string }>,
  onAction: vi.fn(),
  i18n: { t: (s: string) => `t:${s}` } as any,
};

describe('EditGridActions', () => {
  it('returns null when readOnly + hideViewButton and no additional actions', () => {
    mq.isLessThanTabletL = false;
    const { container } = render(
      <EditGridActions
        {...baseProps}
        readOnly
        hideViewButton
        additionalActions={[]}
      />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('mobile: opens BottomSheet via InlineButton and executes actions, then closes', async () => {
    mq.isLessThanTabletL = true;
    const onAction = vi.fn();
    const onEditClick = vi.fn();
    const onDeleteClick = vi.fn();

    render(
      <EditGridActions
        {...baseProps}
        drawerText="Actions"
        onAction={onAction}
        onEditClick={onEditClick}
        onDeleteClick={onDeleteClick}
        additionalActions={[{ label: 'add', code: 'ADD' }]}
      />,
    );

    expect(screen.getByTestId('inline-button')).toBeInTheDocument();
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false');

    await userEvent.click(screen.getByTestId('inline-button'));
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'true');

    // additional action label is passed through i18n.t
    const items = screen.getAllByTestId('menu-item');
    expect(items[0]).toHaveTextContent('t:add');

    // click additional action
    await userEvent.click(items[0]);
    expect(onAction).toHaveBeenCalledWith('ADD');
    // sheet should close after action
    expect(screen.getByTestId('bottom-sheet')).toHaveAttribute('data-open', 'false');

    // reopen to test edit/delete
    await userEvent.click(screen.getByTestId('inline-button'));
    const editBtnEl = screen.getByText('Edit');
    await userEvent.click(editBtnEl);
    expect(onEditClick).toHaveBeenCalled();

    const deleteBtnEl = screen.getByText('Delete');
    await userEvent.click(deleteBtnEl);
    expect(onDeleteClick).toHaveBeenCalled();

    expect(document.querySelectorAll('hr').length).toBe(1);
  });

  it('desktop: renders Popper content with additional and view action in readOnly mode and shows divider', async () => {
    mq.isLessThanTabletL = false;
    const onViewClick = vi.fn();

    render(
      <EditGridActions
        {...baseProps}
        readOnly
        hideViewButton={false}
        onViewClick={onViewClick}
        additionalActions={[{ label: 'export', code: 'EXP' }]}
      />,
    );

    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');
    expect(screen.getByTestId('menu-list')).toBeInTheDocument();

    const items = screen.getAllByTestId('menu-item');
    expect(items[0]).toHaveTextContent('t:export');
    // divider between additional actions and view is rendered on desktop when hideViewButton=false
    const divider = screen.getByText((_, el) => el?.tagName.toLowerCase() === 'hr') as HTMLElement | null;
    expect(divider).toBeTruthy();

    // View button present and clickable
    const viewBtn = items[1];
    expect(viewBtn).toHaveTextContent('View');
    await userEvent.click(viewBtn);
    expect(onViewClick).toHaveBeenCalled();
  });

  it('respects disabled states for edit/delete on desktop', async () => {
    mq.isLessThanTabletL = false;

    render(
      <EditGridActions
        {...baseProps}
        editButtonDisabled
        deleteButtonDisabled
        readOnly={false}
      />,
    );

    const editBtn = screen.getByText('Edit');
    expect(editBtn).toBeDisabled();

    const deleteBtn = screen.getByText('Delete');
    expect(deleteBtn).toBeDisabled();
  });

  // Extra case: additionalActions with empty code is treated as empty list
  it('treats additionalActions with empty code as empty', () => {
    mq.isLessThanTabletL = false;
    render(
      <EditGridActions
        {...baseProps}
        readOnly
        hideViewButton={false}
        additionalActions={[{ label: 'x', code: '' }]}
      />,
    );
    // Only view should be present
    const items = screen.getAllByTestId('menu-item');
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent('View');
  });
});
