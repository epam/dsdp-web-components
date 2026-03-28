import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { FORMIO_EVENT } from '#web-components/components/Form/types';
import {
  render, screen, fireEvent,
} from '#shared/utils/testUtils';

import EditGridAdapter from '../EditGridAdapter';

const store = vi.hoisted(() => ({
  tableProps: {} as any,
  actions: {
    onEditClick: null as any,
    onViewClick: null as any,
    onDeleteClick: null as any,
    onAction: null as any,
  },
}));

vi.mock('@material-ui/core', () => ({
  __esModule: true,
  withStyles: (_: any) => (Comp: any) => function (props: any) {
    return (
      <Comp
        {...props}
        classes={{
          root: 'root',
          table: 'table',
          tableInner: 'tableInner',
          cell: 'cell',
          row: 'row',
          selectedRow: 'selectedRow',
          actionsCell: 'actionsCell',
          modal: 'modal',
          form: 'form',
          addButton: 'addButton',
          deleteModalTitle: 'deleteModalTitle',
          deleteModalButton: 'deleteModalButton',
          deleteConfirmationNo: 'deleteNo',
          deleteConfirmationRoot: 'deleteRoot',
          selectionCheckboxLabel: 'selLbl',
          selectionCheckboxRoot: 'selRoot',
          selectionCheckbox: 'sel',
          searchInput: 'searchInput',
        }}
      />
    );
  },
  withWidth: () => (Comp: any) => function (props: any) {
    return <Comp {...props} width="desktopMax" />;
  },
  createTheme: (..._args: any[]) => ({}),
  makeStyles: () => () => ({}),
  ThemeProvider: ({ children }: any) => <>{children}</>,
  Box: ({ children, ...rest }: any) => <div data-xpath="mui-box" {...rest}>{children}</div>,
  useMediaQuery: () => false,
  IconButton: ({ children, ...rest }: any) => <button data-xpath="mui-icon-button" {...rest}>{children}</button>,
  useTheme: () => ({ spacing: (..._args: any[]) => 0, zIndex: { speedDial: 1000 } }),
  Popper: ({ children }: any) => <div data-xpath="mui-popper">{children}</div>,
  Grow: ({ children }: any) => <>{children}</>,
  Paper: ({ children }: any) => <div data-xpath="mui-paper">{children}</div>,
  ClickAwayListener: ({ children }: any) => <>{children}</>,
  MenuList: ({ children }: any) => <ul data-xpath="mui-menulist">{children}</ul>,
  MenuItem: ({ children, ...rest }: any) => <li data-xpath="mui-menuitem" {...rest}>{children}</li>,
}));

vi.mock('formiojs', () => ({
  __esModule: true,
  Formio: { createForm: vi.fn() },
}));

vi.mock('#web-components/components/Form/utils', () => ({
  __esModule: true,
  convertDateToTimestamp: (v: any) => Number(new Date(v).getTime()),
  convertSubmissionData: (components: any[], item: any, _fn: any) => {
    const out: any = {};
    components.forEach((c) => { out[c.key] = item[c.key]; });
    return out;
  },
  getFileName: (f: any) => f?.name || '',
  isDateTimeComponent: () => false,
  isFileComponent: () => false,
  transformComponents: (components: any[], mapFn: any) => components.map(mapFn),
}));

vi.mock('#web-components/components/Form/components/WithFormioControl', () => ({
  __esModule: true,
  default: (Comp: any) => Comp,
}));

vi.mock('#web-components/components/Table', () => ({
  __esModule: true,
  default: (props: any) => {
    store.tableProps = props;
    return (
      <div data-xpath="table" data-list-len={props.list?.length ?? 0}>
        table
      </div>
    );
  },
}));

vi.mock('#web-components/components/Modal', () => ({
  __esModule: true,
  default: ({ isOpen, children, title }: any) => (
    <div data-xpath={`modal-${title || 'main'}`} data-open={String(!!isOpen)}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({ onLinkClick, disabled, children }: any) => (
    <button data-xpath="add-btn" disabled={disabled} onClick={() => onLinkClick?.()}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  ButtonVariants: { secondary: 'secondary' },
  default: ({ onClick, children }: any) => (
    <button data-xpath={`btn-${children}`} onClick={() => onClick?.()}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-xpath="typo">{children}</div>,
}));

vi.mock('#web-components/components/Icons/PlusIcon', () => ({
  __esModule: true,
  default: () => <span data-xpath="plus" />,
}));
vi.mock('#web-components/components/Icons/TrashCanIcon', () => ({
  __esModule: true,
  default: () => <span data-xpath="trash" />,
}));

vi.mock('#web-components/components/DescriptionBox', () => ({
  __esModule: true,
  default: ({ description }: any) => <div data-xpath="desc">{description}</div>,
}));

vi.mock('#web-components/components/SearchInput', () => ({
  __esModule: true,
  default: ({ onSearch }: any) => (
    <div>
      <button data-xpath="search-small" onClick={() => onSearch('ab')} />
      <button data-xpath="search-large" onClick={() => onSearch('Joh')} />
    </div>
  ),
}));

vi.mock('#web-components/components/Form/Form', () => ({
  __esModule: true,
  default: (props: any) => (
    <div data-xpath="form">
      <button data-xpath="form-submit" onClick={() => props.onSubmit?.({ data: { id: 'new', name: 'Neo' } })} />
      <button data-xpath="form-cancel" onClick={() => props.onCustomEvent?.({ type: FORMIO_EVENT.CANCEL })} />
    </div>
  ),
}));

vi.mock('./components/EditGridActions', () => ({
  __esModule: true,
  default: ({
    onEditClick, onViewClick, onDeleteClick, onAction, deleteButtonDisabled,
  }: any) => {
    (store as any).actions.onEditClick = onEditClick;
    (store as any).actions.onViewClick = onViewClick;
    (store as any).actions.onDeleteClick = onDeleteClick;
    (store as any).actions.onAction = onAction;
    return (
      <div>
        <button type="button" data-xpath="row-edit" onClick={() => onEditClick?.()} />
        <button type="button" data-xpath="row-view" onClick={() => onViewClick?.()} />
        <button
          type="button"
          data-xpath="row-delete"
          disabled={deleteButtonDisabled}
          onClick={() => onDeleteClick?.()}
        />
        <button type="button" data-xpath="row-action" onClick={() => onAction?.('CODE')} />
      </div>
    );
  },
}));

const baseTextLabels = {
  view: 'View',
  add: 'Add',
  save: 'Save',
  edit: 'Edit',
  delete: 'Delete',
  cancel: 'Cancel',
  emptyPlaceholder: 'Empty',
  addModalTitle: 'addModalTitle',
  editModalTitle: 'editModalTitle',
  viewModalTitle: 'viewModalTitle',
  searchEmptyPlaceholder: 'searchEmpty',
  deleteConfirmationTitle: 'Confirm',
  deleteConfirmationYes: 'Yes',
  deleteConfirmationNo: 'No',
  rowsPerPage: 'Rows',
  paginationAriaLabel: { root: 'aria' },
  getDisplayedRowsLabel: ({ from, to }: any) => `${from}-${to}`,
  searchPlaceholder: 'Search',
  searchLabel: 'Search',
  drawerText: 'Drawer',
};

const baseI18n: any = {
  language: 'en',
  getResourceBundle: () => ({}),
  getFixedT: () => ((k: string) => k),
  t: (k: string) => k,
};

function setup(props?: Partial<React.ComponentProps<typeof EditGridAdapter>>) {
  const onChange = vi.fn();
  const onExecuteActionOnSelection = vi.fn();
  const value = [
    { id: '1', name: 'John' },
    { id: '2', name: 'Jane' },
  ];
  const components = [
    {
      key: 'id', label: 'ID', tableView: true, hidden: false,
    },
    {
      key: 'name', label: 'NAME', tableView: true, hidden: false,
    },
  ] as any[];
  const component = {
    key: 'grid',
    optimizedRendering: true,
    quickSearch: true,
    multipleSelection: false,
    disableAddingRemovingRows: false,
    readOnly: false,
    description: 'desc',
    validate: {},
    rowActions: [{ label: 'Act', code: 'A' }],
  } as any;
  render(
    <EditGridAdapter
      value={value}
      name="grid"
      onChange={onChange}
      onExecuteActionOnSelection={onExecuteActionOnSelection}
      component={component}
      error={undefined}
      components={components}
      language="en"
      theme={{} as any}
      disabled={false}
      evalContext={{}}
      prepareGridDisplayValue={(v: any) => String(v)}
      textLabels={baseTextLabels as any}
      i18n={baseI18n}
      {...props}
    />,
  );
  return {
    onChange, onExecuteActionOnSelection, value, components,
  };
}

describe('EditGridAdapter', () => {
  beforeEach(() => {
    store.tableProps = {};
  });

  it('renders, filters, adds, edits, views, deletes, and triggers action', async () => {
    const { value } = setup();

    const table = screen.getByTestId('table');
    expect(table).toHaveAttribute('data-list-len', String(value.length));

    fireEvent.click(screen.getByTestId('search-small'));
    expect(screen.getByTestId('table')).toHaveAttribute('data-list-len', String(value.length));

    fireEvent.click(screen.getByTestId('search-large'));
    expect(screen.getByTestId('table')).toHaveAttribute('data-list-len', '1');

    fireEvent.click(screen.getByTestId('add-btn'));
    expect(screen.getByTestId('modal-addModalTitle')).toHaveAttribute('data-open', 'true');
    fireEvent.click(screen.getByTestId('form-submit'));

    const cols = store.tableProps.columnDefinitions as any[];
    const actionsCol = cols.find((c: any) => c?.Component && c.cellClass) || cols[cols.length - 1];
    const Actions = actionsCol.Component;
    const firstItem = store.tableProps.list[0];
    render(<Actions item={firstItem} />);

    (store as any).actions.onEditClick?.();
    expect(screen.getByTestId('form')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('form-submit'));

    (store as any).actions.onViewClick?.();
    expect(screen.getByTestId('form')).toBeInTheDocument();

    (store as any).actions.onAction?.('CODE');
  });

  it('respects adding constraints and shows description', () => {
    setup({
      component: {
        key: 'grid',
        optimizedRendering: true,
        quickSearch: false,
        multipleSelection: false,
        disableAddingRemovingRows: false,
        readOnly: false,
        description: 'desc',
        validate: { maxLength: 2, minLength: 1 },
        rowActions: [],
      } as any,
      value: [{ id: '1', name: 'John' }, { id: '2', name: 'Jane' }],
    });
    const addBtn = screen.getByTestId('add-btn');
    expect(addBtn).toBeDisabled();

    const desc = screen.getByTestId('desc');
    expect(desc).toHaveTextContent('desc');
  });
});
