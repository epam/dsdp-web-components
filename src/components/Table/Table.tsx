import React from 'react';
import type { WithStyles, WithWidth } from '@material-ui/core';
import MuiTable from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import { LabelDisplayedRowsArgs, TablePagination } from '@material-ui/core';
import { TablePaginationActionsProps } from '@material-ui/core/TablePagination/TablePaginationActions';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import uniqueId from 'lodash/uniqueId';
import isNumber from 'lodash/isNumber';

import clsx from 'clsx';

import {
  AriaLabel,
  ColumnDefinition,
  ListItem,
  Order,
  XPathTable,
  XPathTablePagination,
  FilterParams,
} from '#web-components/types/table';
import { createXPathParam } from '#web-components/utils/xPath';
import Typography from '#web-components/components/Typography';
import TextCell from './Cells/TextCell';
import { ROWS_PER_PAGE_OPTIONS } from './constants';
import TableHead from './components/TableHead';
import TablePaginationActions from './components/TablePaginationActions';
import type styles from './Table.styles';
import { localizedInsensitiveOrderBy } from './utils/sort';
import MemorizedCell from './Cells/MemorizedCell';
import MobileCards from './components/MobileCards';
import EmptyPlaceholder from './components/EmptyPlaceholder';

export interface TableProps {
  columnDefinitions: ColumnDefinition[],
  list: ListItem[],
  hideEmptyPlaceholder?: boolean,
  emptyPlaceholder?: string,
  emptyPlaceholderIcon?: string | JSX.Element,
  emptyPlaceholderInline?: boolean;
  order?: Order,
  orderField?: string,
  showAllRows?: boolean,
  onOrderChange?: (orderField: string, order: Order) => void;
  header?: {
    'data-xpath'?: string,
    hide?: boolean
  };
  onFilterChange?: (filterPrams: FilterParams) => void;
  pagination: {
    getDisplayedRowsLabel?: (params: { from: number, to: number, count?: number }) => string;
    labelRowsPerPage?: string;
    ariaLabel?: AriaLabel;
    page?: number;
    rowsPerPage?: number;
    totalItems?: number;
    hidePaginationControls?: boolean;
    'data-xpath'?: XPathTablePagination;
  };
  'data-xpath'?: XPathTable,
  dataXpathTableRowPropName?: string,
  locale?: string,
  getRowClass?: (item: ListItem) => string;
  mobile?: {
    onSearch: (str: string) => void,
    placeholder: string
    hasSearch?: boolean
  }
}

export interface Props extends WithWidth, WithStyles<typeof styles>, TableProps { }

interface State {
  page: number,
  rowsPerPage: number,
  order: Order,
  orderField: string,
}

export default class Table extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    const { page: pageProps, rowsPerPage: rowsPerPageProps } = props.pagination;

    this.state = {
      order: Order.asc,
      orderField: '',
      page: pageProps || 0,
      rowsPerPage: rowsPerPageProps || ROWS_PER_PAGE_OPTIONS[0],
    };
  }

  componentDidUpdate({ list: prevList }: Readonly<Props>): void {
    const { list: propsList } = this.props;
    if (prevList.length !== propsList.length) {
      this.setState({ page: 0 });
    }
  }

  getOrder = () => {
    const { order: orderProps } = this.props;
    const { order: orderState } = this.state;
    return orderProps || orderState;
  };

  getOrderField = () => {
    const { orderField: orderFieldProps } = this.props;
    const { orderField: orderFieldState } = this.state;
    return orderFieldProps || orderFieldState;
  };

  getPage = () => {
    const { page: pageProps } = this.props.pagination;
    const { page: pageState } = this.state;
    return pageProps || pageState;
  };

  getRowsPerPage = () => {
    const { list, showAllRows } = this.props;
    if (showAllRows) {
      return list.length;
    }
    const { rowsPerPage: rowsPerPageProps } = this.props.pagination;
    const { rowsPerPage: rowsPerPageState } = this.state;

    return rowsPerPageProps || rowsPerPageState;
  };

  handleRequestSort = (_event: React.MouseEvent<unknown>, property: string, direction?: Order) => {
    const { onOrderChange, onFilterChange } = this.props;
    const order = this.getOrder();
    const orderField = this.getOrderField();

    let newOrder: Order;
    const rowsPerPage = this.getRowsPerPage();
    const page = this.getPage();

    if (direction) {
      newOrder = direction;
    } else {
      const isAsc = orderField === property && order === Order.asc;
      newOrder = isAsc ? Order.desc : Order.asc;
    }

    if (onOrderChange || onFilterChange) {
      if (onOrderChange) { onOrderChange(property, newOrder); }
      if (onFilterChange) {
        onFilterChange({
          page,
          rowsPerPage,
          order: newOrder,
          orderField: property,
        });
      }
    } else {
      this.setState({
        order: newOrder,
        orderField: property,
      });
    }
  };

  handleChangePage = (_event: unknown, page: number) => {
    const { onFilterChange } = this.props;

    if (onFilterChange) {
      const rowsPerPage = this.getRowsPerPage();
      const order = this.getOrder();
      const orderField = this.getOrderField();

      onFilterChange({
        page,
        rowsPerPage,
        order,
        orderField,
      });
    } else {
      this.setState({ page });
    }
  };

  handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rowsPerPage = parseInt(event.target.value, 10);
    const { onFilterChange } = this.props;
    const order = this.getOrder();
    const orderField = this.getOrderField();

    if (onFilterChange) {
      onFilterChange({
        page: 0,
        rowsPerPage,
        order,
        orderField,
      });
    } else {
      this.setState({
        page: 0,
        rowsPerPage,
      });
    }
  };

  getDisplayedRowsLabel = ({ from, to, count }: LabelDisplayedRowsArgs) => {
    const { classes, pagination: { getDisplayedRowsLabel = () => '' } } = this.props;
    const { list } = this.getListItem();

    return (
      <Typography
        data-xpath="paginationCaption"
        variant="textSmallCompact"
        className={classes.paginationCaption}
        component="span"
      >
        {getDisplayedRowsLabel({
          from,
          to: this.isTotalKnown() ? to : from + list.length - 1,
          count: this.isTotalKnown() ? count : undefined,
        })}
      </Typography>
    );
  };

  isTotalKnown = () => {
    const { onFilterChange, pagination: { totalItems } } = this.props;

    return !(onFilterChange && !isNumber(totalItems));
  };

  calculateColumnDefinitionWidths = () => {
    const { columnDefinitions } = this.props;
    const totalWidthWeight = columnDefinitions.reduce((sum, cd) => {
      return sum + (isNumber(cd.width) ? cd.width : 0);
    }, 0);
    const widthWeightRatio = totalWidthWeight ? 100 / totalWidthWeight : 1;

    return columnDefinitions.map((cd) => {
      return {
        ...cd,
        width: isNumber(cd.width) ? `${cd.width * widthWeightRatio}%` : cd.width,
      };
    }) as ColumnDefinition[];
  };

  renderCell = (item: ListItem, columnDefinition: ColumnDefinition) => {
    const { classes } = this.props;
    const {
      property,
      height,
      Component = TextCell,
      cellClass,
    } = columnDefinition;

    return (
      columnDefinition.shouldMemoize ? (
        <MemorizedCell
          key={property}
          item={item}
          columnDefinition={columnDefinition}
          classes={classes}
        />
      ) : (
        <TableCell
          id={property}
          key={property}
          classes={{
            root: clsx(classes.cell, cellClass, height === 'large' && classes.cellLarge),
          }}
        >
          <Component item={item} columnDefinition={columnDefinition} />
        </TableCell>
      )
    );
  };

  getOverThePageSizeCount = () => {
    const { list } = this.props;
    const rowsPerPage = this.getRowsPerPage();

    return list.length - rowsPerPage;
  };

  getListItem = () => {
    const { onFilterChange, list, pagination: { totalItems } } = this.props;
    const order = this.getOrder();
    const orderField = this.getOrderField();
    const page = this.getPage();
    const rowsPerPage = this.getRowsPerPage();
    const orderFieldDefinition = this.props.columnDefinitions.find((def) => def.property === orderField);
    const orderedList = orderFieldDefinition?.sortFunction
      ? orderFieldDefinition?.sortFunction(list, orderField, order)
      : localizedInsensitiveOrderBy(list, orderField, order, this.props.locale);
    const overPageSize = this.getOverThePageSizeCount();
    const controlledList = overPageSize > 0 ? orderedList.slice(0, -overPageSize) : orderedList;
    const controlledListTotal = this.isTotalKnown()
      ? totalItems
      : page * rowsPerPage + list.length;

    return {
      list: (onFilterChange
        ? controlledList
        : orderedList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)),
      totalItems: onFilterChange ? controlledListTotal : list.length,
    };
  };

  showPlaceholder = (totalItems: number) => {
    const {
      hideEmptyPlaceholder = false,
    } = this.props;
    return !hideEmptyPlaceholder && !totalItems;
  };

  renderPagination = () => {
    const { totalItems } = this.getListItem();
    const { pagination, classes } = this.props;
    const rowsPerPage = this.getRowsPerPage();
    const page = this.getPage();
    const canRenderCurrentPage = (totalItems || 0) > page * rowsPerPage;
    const calculatedPage = canRenderCurrentPage ? page : 0;
    return !pagination.hidePaginationControls && !!totalItems && (
      <TablePagination
        classes={{
          root: classes.paginationRoot,
          selectRoot: classes.paginationSelectRoot,
          select: classes.paginationSelect,
          toolbar: classes.paginationToolbar,
          caption: classes.caption,
          spacer: classes.spacer,
        }}
        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
        component="div"
        count={totalItems}
        rowsPerPage={rowsPerPage}
        page={calculatedPage}
        onPageChange={this.handleChangePage}
        onRowsPerPageChange={this.handleChangeRowsPerPage}
        labelRowsPerPage={(
          <Typography
            variant="textSmallCompact"
            data-xpath="pagination.labelRowsPerPage"
            component="span"
            className={classes.labelRowsPerPage}
          >{pagination.labelRowsPerPage}
          </Typography>
        )}
        labelDisplayedRows={this.getDisplayedRowsLabel}
        ActionsComponent={pagination.ariaLabel ? (actions: TablePaginationActionsProps) => TablePaginationActions(
          {
            ...actions,
            'data-xpath': pagination?.['data-xpath'],
            ariaLabel: pagination.ariaLabel as AriaLabel,
            isTotalKnown: this.isTotalKnown(),
            disableNextPage: !this.isTotalKnown() && this.getOverThePageSizeCount() <= 0,
          },
        ) : undefined}
        SelectProps={{
          id: 'rowsPage',
          inputProps: {
            'data-xpath': pagination?.['data-xpath']?.tablePageCountSelect,
            'aria-label': pagination?.['data-xpath']?.tablePageCountSelect,
            'aria-labelledby': 'rowsPage',
          },
          MenuProps: {
            classes: { paper: classes.paginationSelectMenu },
          },
          IconComponent: ExpandMoreIcon,
        }}
      />
    );
  };

  render() {
    const {
      columnDefinitions,
      classes,
      getRowClass,
      header,
      emptyPlaceholderInline,
      'data-xpath': dataXpath,
      dataXpathTableRowPropName = 'id',
      emptyPlaceholder,
      emptyPlaceholderIcon,
      width,
      mobile,
    } = this.props;
    const order = this.getOrder();
    const orderField = this.getOrderField();
    const { list, totalItems } = this.getListItem();

    if (width === 'tabletS' || width === 'mobile' || width === 'xs') {
      return (
        <>
          <MobileCards
            list={list}
            columnDefinitions={columnDefinitions}
            getCardClass={getRowClass}
            emptyPlaceholder={(
              <EmptyPlaceholder
                emptyPlaceholder={emptyPlaceholder}
                emptyPlaceholderIcon={emptyPlaceholderIcon}
                emptyPlaceholderInline={emptyPlaceholderInline}
              />
            )}
            emptyPlaceholderIcon={emptyPlaceholderIcon}
            onSearch={mobile?.onSearch}
            placeholder={mobile?.placeholder}
            hasSearch={mobile?.hasSearch}
            onRequestSort={this.handleRequestSort}
          />
          {this.renderPagination()}
        </>
      );
    }

    return (
      <div className={classes.root} data-xpath={dataXpath?.tableContainer}>
        <div className={classes.tableContainer}>
          <TableContainer>
            <MuiTable
              className={clsx(
                classes.table,
                this.showPlaceholder(totalItems || 0) && !emptyPlaceholderInline ? classes.tableWithPlaceholder : '',
              )}
              size="medium"
              aria-label="table"
            >
              <colgroup>
                {
                  this.calculateColumnDefinitionWidths().map((def) => (
                    <col span={1} style={{ width: def.width }} key={def.property} />
                  ))
                }
              </colgroup>
              {!header?.hide && (
                <TableHead
                  columnDefinitions={columnDefinitions}
                  order={order}
                  orderField={orderField}
                  data-xpath={header?.['data-xpath']}
                  onRequestSort={this.handleRequestSort}
                />
              )}
              <TableBody>
                {list.map((row) => {
                  return (
                    <TableRow
                      tabIndex={-1}
                      key={row.editGridItemId || row.id || uniqueId('key_')}
                      data-xpath={createXPathParam(
                        dataXpath?.tableRow,
                        row[dataXpathTableRowPropName as keyof ListItem],
                      )}
                      className={clsx(classes.row, getRowClass?.(row))}
                    >
                      {
                        columnDefinitions.map((definition) => (
                          this.renderCell(row, definition)
                        ))
                      }
                    </TableRow>
                  );
                })}
                {
                  (this.showPlaceholder(totalItems || 0) && emptyPlaceholderInline) && (
                    <tr className={clsx(classes.placeholder, classes.placeholderInline)}>
                      <td className={classes.placeholderCell}>
                        <div className={classes.placeholderCellText}>
                          <EmptyPlaceholder
                            emptyPlaceholder={emptyPlaceholder}
                            emptyPlaceholderIcon={emptyPlaceholderIcon}
                            emptyPlaceholderInline={emptyPlaceholderInline}
                          />
                        </div>
                      </td>
                    </tr>
                  )
                }
              </TableBody>
            </MuiTable>
          </TableContainer>
        </div>
        {
          (this.showPlaceholder(totalItems || 0) && !emptyPlaceholderInline) && (
            <div className={classes.placeholder}>
              <EmptyPlaceholder
                emptyPlaceholder={emptyPlaceholder}
                emptyPlaceholderIcon={emptyPlaceholderIcon}
                emptyPlaceholderInline={emptyPlaceholderInline}
              />
            </div>
          )
        }
        {
          this.renderPagination()
        }
      </div>
    );
  }
}
