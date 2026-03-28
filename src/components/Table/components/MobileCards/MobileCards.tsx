import React, { useMemo } from 'react';
import { makeStyles } from '@material-ui/core';
import { type TableProps } from 'components/Table/Table';
import { ListItem, Order } from '#web-components/types/table';
import uniqueId from 'lodash/uniqueId';
import TextCell from '#web-components/components/Table/Cells/TextCell';
import styles from './MobileCards.styles';
import MobileCard from './components/MobileCard';
import Toolbar from './components/Toolbar';

const useStyles = makeStyles(styles, { name: 'MobileCards' });
type List = ListItem & { processInstanceId?: string };
type MobileCardsProps = Pick<TableProps,
'columnDefinitions' | 'getRowClass' | 'emptyPlaceholderIcon'> & {
  list: List[];
  onRequestSort: (event: React.MouseEvent<unknown>, property: string, direction: Order) => void;
  emptyPlaceholder: React.ReactNode;
  getCardClass?: (item: ListItem) => string;
  onSearch?: (str: string) => void,
  placeholder?: string,
  hasSearch?: boolean,
};

export default function MobileCards({
  list, columnDefinitions, getCardClass, emptyPlaceholder, onSearch, onRequestSort, placeholder, hasSearch,
}: MobileCardsProps) {
  const classes = useStyles();
  const prepareItemsSort = useMemo(() => columnDefinitions
    .filter((cd) => cd.sortable !== false)
    .map((cd) => [
      {
        id: uniqueId(), key: cd.property, title: `${cd.title} ↓`, direction: Order.desc,
      },
      {
        id: uniqueId(), key: cd.property, title: `${cd.title} ↑`, direction: Order.asc,
      },
    ])
    .flat(), [columnDefinitions]);

  const preparedColumnDefinitions = columnDefinitions.map((cd) => ({ ...cd, Component: cd.Component || TextCell }));

  function renderCards() {
    if (list.length === 0) {
      return <div className={classes.emptyPlaceholder}>{emptyPlaceholder}</div>;
    }

    return list.map((item) => (
      <MobileCard
        key={item.id || item.editGridItemId}
        item={item}
        columnDefinitions={preparedColumnDefinitions}
        className={getCardClass?.(item)}
      />
    ));
  }

  return (
    <div className={classes.root}>
      <Toolbar
        placeholder={placeholder}
        onSearch={onSearch}
        onRequestSort={onRequestSort}
        itemsSort={prepareItemsSort}
        hasSearch={hasSearch}
      />
      {renderCards()}
    </div>
  );
}
