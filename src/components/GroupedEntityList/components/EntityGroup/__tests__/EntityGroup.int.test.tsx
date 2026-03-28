import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import EntityGroupComponent from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      title: 'title',
      mb2: 'mb2',
      rowDistance: 'rowDistance',
    }),
    Box: ({ children, className, ...rest }: any) => (
      <div data-xpath="box" className={className} {...rest}>
        {children}
      </div>
    ),
  };
});

vi.mock('#web-components/components/Icons/BackLeftIcon/BackLeftIcon', () => ({
  __esModule: true,
  default: () => <i data-xpath="back-left" />,
}));

vi.mock('#web-components/components/Icons', () => ({
  __esModule: true,
  FolderIcon: () => <i data-xpath="folder-icon" />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, children, ...rest
  }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className} {...rest}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({
    onLinkClick, leftIcon, children, ...rest
  }: any) => (
    <button type="button" onClick={onLinkClick} {...rest}>
      <span data-xpath="inline-left">{leftIcon}</span>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/ServiceCard', () => ({
  __esModule: true,
  default: ({
    children, onClick, actions, className, variant, ...rest
  }: any) => (
    <button data-xpath="servicecard" data-variant={variant} className={className} onClick={onClick} {...rest}>
      <span data-xpath="servicecard-title">{children}</span>
      {actions ? <div data-xpath="actions">{actions}</div> : null}
    </button>
  ),
}));

describe('EntityGroupComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders navbar with back button (data-xpath), empty placeholder with FolderIcon when no entities', () => {
    const backToGroups = vi.fn();
    render(
      <EntityGroupComponent
        group={{ name: 'Group X', entityList: [] } as any}
        emptyPlaceholder="No entities here"
        backToGroups={backToGroups}
        data-xpath={{
          backToGroups: 'backToGroups.button',
        }}
      />,
    );

    const titleBox = document.querySelector('.title') as HTMLElement;
    expect(titleBox).not.toBeNull();
    expect(screen.queryByTestId('inline-left')).toContainElement(screen.queryByTestId('back-left'));
    expect(screen.queryByTestId('backToGroups.button')).toHaveTextContent('Group X');
    fireEvent.click(screen.getByTestId('backToGroups.button'));
    expect(backToGroups).toHaveBeenCalled();

    expect(screen.getByTestId('folder-icon')).toBeInTheDocument();
    const typos = screen.getAllByTestId('typography');
    expect(typos.some((t) => t.textContent === 'No entities here')).toBe(true);
  });

  it('renders list header (groupTitle) and entities, fires onEntitySelect', () => {
    const onEntitySelect = vi.fn();
    function GroupActions({ item, unselectGroup }: any) {
      return (
        <button type="submit" data-xpath="group-actions" onClick={unselectGroup}>
          GA:
          {item.name}
        </button>
      );
    }
    function EntityTableActions({
      item, list, groupName, existingGroupNames, moveToUngroupedEnable,
    }: any) {
      return (
        <div
          data-xpath="eta"
          data-item={item.id}
          data-list={list.length}
          data-group={groupName}
          data-existing={existingGroupNames.join(',')}
          data-move={String(!!moveToUngroupedEnable)}
        />
      );
    }
    const backToGroups = vi.fn();

    render(
      <EntityGroupComponent
        group={{
          name: 'G',
          entityList: [
            { id: 'e1', name: 'Entity 1' },
            { id: 'e2', name: 'Entity 2' },
          ],
        } as any}
        emptyPlaceholder="Empty"
        backToGroups={backToGroups}
        onEntitySelect={onEntitySelect}
        groupTitle="Entities"
        existingGroupNames={['A', 'B']}
        EntityTableActions={EntityTableActions as any}
        GroupActions={GroupActions as any}
      />,
    );

    expect(screen.getAllByTestId('typography').find((t) => t.textContent === 'Entities')).toBeTruthy();

    const cards = screen.getAllByTestId('servicecard');
    expect(cards.length).toBe(2);
    expect(cards[0]).toHaveAttribute('data-variant', 'compact');
    expect(cards[0]).toHaveClass('rowDistance');
    expect(screen.getAllByTestId('servicecard-title')[0]).toHaveTextContent('Entity 1');

    fireEvent.click(cards[0]);
    expect(onEntitySelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'e1' }));

    const actions = screen.getAllByTestId('eta');
    expect(actions[0]).toHaveAttribute('data-item', 'e1');
    expect(actions[0]).toHaveAttribute('data-list', '2');
    expect(actions[0]).toHaveAttribute('data-group', 'G');
    expect(actions[0]).toHaveAttribute('data-existing', 'A,B');
    expect(actions[0]).toHaveAttribute('data-move', 'true');

    fireEvent.click(screen.getByTestId('group-actions'));
    expect(backToGroups).toHaveBeenCalled();
  });

  it('respects readonly and disableNavBar flags (no actions or title header)', () => {
    render(
      <EntityGroupComponent
        group={{
          name: 'ReadOnly G',
          entityList: [{ id: 'e1', name: 'Entity 1' }],
        } as any}
        emptyPlaceholder="Empty"
        backToGroups={vi.fn()}
        readonly
        disableNavBar
        groupTitle="Should not show"
        EntityTableActions={() => <div data-xpath="eta" />}
        GroupActions={() => <div data-xpath="ga" />}
      />,
    );

    expect(screen.queryByTestId('inline-btn')).toBeNull();
    expect(screen.queryByText('Should not show')).toBeNull();

    expect(screen.queryByTestId('eta')).toBeNull();
    expect(screen.queryByTestId('ga')).toBeNull();
  });
});
