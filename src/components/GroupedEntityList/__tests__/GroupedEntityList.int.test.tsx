import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import GroupedEntityList from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      mb4: 'mb4',
      mb2: 'mb2',
      mt6: 'mt6',
      rowDistance: 'rowDistance',
    }),
    Box: ({ children }: any) => <div data-xpath="box">{children}</div>,
  };
});

const egPropsStore: any = {};
vi.mock('../components/EntityGroup', () => ({
  __esModule: true,
  default: (props: any) => {
    egPropsStore.latest = props;
    return (
      <div data-title={props.groupTitle} data-xpath={props['data-xpath']?.backToGroups}>
        <button type="button" data-xpath="eg-back" onClick={props.backToGroups}>back</button>
        <button
          type="button"
          data-xpath="eg-select-entity"
          onClick={() => props.onEntitySelect({
            id: 'e1', name: 'Entity 1', steps: [{ name: 'Step 1' }, { name: 'Step 2' }],
          })}
        >
          select-entity
        </button>
      </div>
    );
  },
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    children, variant, className, ...rest
  }: any) => (
    <span {...rest} data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/ServiceCard', () => ({
  __esModule: true,
  default: ({
    children, onClick, actions, ...rest
  }: any) => (
    <button {...rest} data-xpath="servicecard" onClick={onClick}>
      <span data-xpath="servicecard-title">{children}</span>
      {actions ? <div data-xpath="actions">{actions}</div> : null}
    </button>
  ),
}));

describe('GroupedEntityList', () => {
  const localization = {
    groupsTitle: 'Groups',
    ungroupsTitle: 'Ungrouped',
    emptyGroupsPlaceholder: 'No groups',
    emptyCurrentGroupPlaceholder: 'Empty group',
  };

  const groupList = [{ name: 'Group A' }, { name: 'Group B' }] as any;
  const ungroupedList = [{ id: 'u1', name: 'U 1' }, { id: 'u2', name: 'U 2' }] as any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders groups list with title and ungrouped list', () => {
    const onGroupSelect = vi.fn();
    const onEntitySelect = vi.fn();
    render(
      <GroupedEntityList
        groupList={groupList}
        ungroupedList={ungroupedList}
        localization={localization as any}
        onGroupSelect={onGroupSelect}
        onEntitySelect={onEntitySelect}
        data-xpath={{ backToGroups: 'dx.back', groupsTitle: 'dx.groups', ungroupedTitle: 'dx.ungroups' } as any}
      />,
    );

    const groupsTitle = screen.getByText('Groups');
    expect(groupsTitle).toBeInTheDocument();

    const cards = screen.getAllByTestId('servicecard');
    expect(cards[0]).toBeInTheDocument();
    expect(screen.getAllByTestId('servicecard-title')[0]).toHaveTextContent('Group A');
    expect(screen.getAllByTestId('servicecard-title')[1]).toHaveTextContent('Group B');

    const ungroupedHeader = screen.getByText('Ungrouped');
    expect(ungroupedHeader).toBeInTheDocument();
    const ungroupedCards = screen.getAllByTestId('servicecard').slice(2);
    expect(ungroupedCards.length).toBe(2);

    fireEvent.click(cards[0]);
    expect(onGroupSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'Group A', name: 'Group A' }));
    const eg = screen.getByTestId('dx.back');
    expect(eg).toHaveAttribute('data-title', 'Ungrouped');
    expect(eg).toHaveAttribute('data-xpath', 'dx.back');

    fireEvent.click(screen.getByTestId('eg-select-entity'));
    expect(onEntitySelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'e1' }));

    const steps = screen.getAllByText(/Step/);
    expect(steps.map((n) => n.textContent)).toEqual(['Step 1', 'Step 2']);
  });

  it('supports NavBar: renders it and hides groups title; backToGroups resets selection', () => {
    const onGroupSelect = vi.fn();
    function NavBar({
      groupName, group, backToGroups, backToGroup, className,
    }: any) {
      return (
        <div data-xpath="navbar" data-groupname={groupName} data-hasgroup={String(!!group)} className={className}>
          <button type="button" data-xpath="nav-back-groups" onClick={backToGroups}>Groups button</button>
          <button type="button" data-xpath="nav-back-group" onClick={backToGroup}>Group button</button>
        </div>
      );
    }

    render(
      <GroupedEntityList
        groupList={groupList}
        ungroupedList={[] as any}
        localization={localization as any}
        onGroupSelect={onGroupSelect}
        NavBar={NavBar as any}
      />,
    );

    expect(screen.getByTestId('navbar')).toHaveAttribute('data-groupname', 'Groups');
    // groups title hidden with NavBar present
    expect(screen.queryByText('Groups')).toBeNull();

    // select a group to update navbar and enable back
    const [g1] = screen.getAllByTestId('servicecard');
    fireEvent.click(g1);
    expect(screen.getByTestId('navbar')).toHaveAttribute('data-hasgroup', 'true');

    // back to groups resets selection and calls onGroupSelect with null
    fireEvent.click(screen.getByTestId('nav-back-groups'));
    expect(onGroupSelect).toHaveBeenCalledWith(null);
    expect(screen.getByTestId('navbar')).toHaveAttribute('data-hasgroup', 'false');
  });

  it('renders actions conditionally based on readonly flags for group and ungrouped lists', () => {
    function EntityGroupTableActions({ item }: any) {
      return (
        <div data-xpath="egta">
          EGTA:
          {item.name}
        </div>
      );
    }
    function EntityTableActions({ item }: any) {
      return (
        <div data-xpath="eta">
          ETA:
          {item.name}
        </div>
      );
    }

    // readonly = true should prevent actions
    const { rerender } = render(
      <GroupedEntityList
        groupList={groupList}
        ungroupedList={ungroupedList}
        localization={localization as any}
        readonly
        EntityGroupTableActions={EntityGroupTableActions as any}
        EntityTableActions={EntityTableActions as any}
      />,
    );
    expect(screen.queryByTestId('egta')).toBeNull();
    expect(screen.queryByTestId('eta')).toBeNull();

    // readonly = false should render actions
    rerender(
      <GroupedEntityList
        groupList={groupList}
        ungroupedList={ungroupedList}
        localization={localization as any}
        EntityGroupTableActions={EntityGroupTableActions as any}
        EntityTableActions={EntityTableActions as any}
      />,
    );
    expect(screen.getAllByTestId('egta').length).toBe(2);
    expect(screen.getAllByTestId('eta').length).toBe(2);
  });
});
