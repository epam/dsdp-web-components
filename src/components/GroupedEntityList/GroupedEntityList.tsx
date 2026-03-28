/* eslint-disable @typescript-eslint/no-non-null-assertion */
import React, {
  useMemo, useState, useCallback, FunctionComponent, useEffect,
} from 'react';
import { Box, makeStyles } from '@material-ui/core';
import get from 'lodash/get';

import { ListItem } from '#web-components/types/table';
import Typography from '#web-components/components/Typography';
import { EntityGroup, EntityItem } from '#web-components/types/groupedEntity';
import ServiceCard from '#web-components/components/ServiceCard';

import clsx from 'clsx';
import EntityGroupComponent from './components/EntityGroup';
import styles from './GroupedEntityList.styles';

import { Case, Switch } from '../SwitchCase';

const useStyles = makeStyles(styles, { name: 'GroupedEntityList' });

export interface GroupedEntityListProps<T, E> {
  groupList: Array<T>,
  ungroupedList: Array<E>,
  onGroupSelect?: (item: EntityGroup | null) => void,
  onEntitySelect?: (item: ListItem) => void,
  readonly?: boolean,
  SelectedGroupActions?: FunctionComponent<{ item: EntityGroup, unselectGroup: () => void }>,
  EntityTableActions?: FunctionComponent<{
    item: ListItem,
    list: Array<EntityItem>,
    groupName?: string,
    existingGroupNames: string[],
    moveToUngroupedEnable?: boolean,
  }>,
  EntityGroupTableActions?: FunctionComponent<{ item: T, list: Array<T> }>,
  localization:{
    groupsTitle: string,
    ungroupsTitle: string,
    emptyGroupsPlaceholder: string,
    emptyCurrentGroupPlaceholder: string,
  },
  'data-xpath'?: {
    backToGroups?: string,
    groupsTitle?: string,
    ungroupedTitle?: string,
    groupItemTitle?: string,
    ungroupedItemTitle?: string,
  },
  existingGroupNames?: string[],
  NavBar?: FunctionComponent<{
    groupName: string,
    group?: EntityGroup | null,
    entity?: EntityItem | null,
    backToGroups?: () => void,
    backToGroup?: () => void,
    className?: string
  }>,
}

export default function GroupedEntityList
<T extends EntityGroup, E extends EntityItem>(props: GroupedEntityListProps<T, E>) {
  const {
    groupList,
    ungroupedList,
    onGroupSelect,
    onEntitySelect,
    localization,
    readonly,
    existingGroupNames,
    SelectedGroupActions,
    EntityTableActions,
    EntityGroupTableActions,
    'data-xpath': dataXpath,
    NavBar,
  } = props;
  const classes = useStyles(props);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<EntityItem | null>(null);

  const normalizedGroupsList = useMemo(() => {
    return (groupList.map((item) => ({ ...item, id: get(item, 'id', item.name) })) || []);
  }, [groupList]);

  const selectGroup = useCallback((index: number) => {
    setSelectedGroupIndex(index);
    if (onGroupSelect) {
      onGroupSelect(normalizedGroupsList[index]);
    }
  }, [normalizedGroupsList, onGroupSelect]);

  const backToGroups = useCallback(() => {
    setSelectedGroupIndex(null);
    setSelectedEntity(null);
    if (onGroupSelect) {
      onGroupSelect(null);
    }
  }, [onGroupSelect]);
  const backToGroup = useCallback(() => {
    setSelectedEntity(null);
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleEntitySelect = useCallback((item: any) => {
    setSelectedEntity(item);
    onEntitySelect?.(item);
  }, [onEntitySelect]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [selectedGroupIndex]);

  const item = selectedEntity as unknown as { steps: Array<{ name: string }> };

  return (
    <>
      {NavBar && (
        <NavBar
          groupName={localization.groupsTitle}
          group={selectedGroupIndex === null ? undefined : normalizedGroupsList[selectedGroupIndex]}
          backToGroups={backToGroups}
          entity={selectedEntity}
          className={classes.mb4}
          backToGroup={backToGroup}
        />
      )}
      <Switch condition>
        <Case value={selectedGroupIndex !== null && selectedEntity === null}>
          <EntityGroupComponent
            backToGroups={backToGroups}
            group={normalizedGroupsList[selectedGroupIndex!]}
            onEntitySelect={handleEntitySelect}
            readonly={readonly}
            existingGroupNames={existingGroupNames}
            GroupActions={SelectedGroupActions}
            EntityTableActions={EntityTableActions}
            emptyPlaceholder={localization.emptyCurrentGroupPlaceholder}
            data-xpath={{ backToGroups: dataXpath?.backToGroups }}
            groupTitle={localization.ungroupsTitle}
            disableNavBar={!!NavBar}
          />
        </Case>
        <Case value={selectedEntity !== null}>
          <Box>
            {!!item?.steps?.length && (
            <ul>
              {item.steps.map((step) => (
                <li key={step.name}>
                  <Typography variant="textSmallCompact">
                    {step.name}
                  </Typography>
                </li>
              ))}
            </ul>
            )}
          </Box>
        </Case>
        <Case value={selectedGroupIndex === null}>
          {!NavBar && !!normalizedGroupsList.length && (
          <Typography data-xpath={dataXpath?.groupsTitle} className={classes.mb2} variant="textSmallCompact">
            {localization.groupsTitle}
          </Typography>
          )}
          {normalizedGroupsList.map((g) => (
            <ServiceCard
              data-xpath={dataXpath?.groupItemTitle}
              variant="default"
              className={classes.rowDistance}
              key={g.id}
              onClick={() => selectGroup(normalizedGroupsList.findIndex((group) => group.name === g.id))}
              actions={EntityGroupTableActions && !readonly
             && <EntityGroupTableActions item={g} list={normalizedGroupsList} />}
            >
              {g.name}
            </ServiceCard>
          ))}
          {ungroupedList?.length ? (
            <>
              <Typography
                className={clsx(classes.mb2, classes.mt6)}
                variant="textSmallCompact"
                data-xpath={dataXpath?.ungroupedTitle}
              >{localization.ungroupsTitle}
              </Typography>
              {ungroupedList.map((ungroupedEntity) => (
                <ServiceCard
                  data-xpath={dataXpath?.ungroupedItemTitle}
                  className={classes.rowDistance}
                  variant="compact"
                  key={ungroupedEntity.id}
                  onClick={() => onEntitySelect && onEntitySelect(ungroupedEntity)}
                  actions={EntityTableActions && !readonly
                  && (
                  <EntityTableActions
                    item={ungroupedEntity}
                    list={ungroupedList}
                    existingGroupNames={existingGroupNames || []}
                  />
                  )}
                >
                  {ungroupedEntity.name}
                </ServiceCard>
              ))}
            </>
          ) : null}
        </Case>
      </Switch>
    </>
  );
}
