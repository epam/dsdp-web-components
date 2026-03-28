import { createStyles, Theme } from '@material-ui/core';
import get from 'lodash/get';
import omit from 'lodash/omit';

import { styleFormIoComponent } from '#web-components/styles/form';
import { COMPONENT_CLASSES } from '../../constants';

const editGridSelector = `.${COMPONENT_CLASSES.editgrid}`;

export default (theme: Theme) => {
  return createStyles({
    '@global': {
      [editGridSelector]: {
        ...get(styleFormIoComponent(COMPONENT_CLASSES.editgrid, theme), editGridSelector, {}),
        '& label.col-form-label, & span.col-form-label': {
          ...theme.typography.h6,
          color: theme.colors.text.primary,
        },
      },
      ...omit(styleFormIoComponent(COMPONENT_CLASSES.editgrid, theme), editGridSelector),
    },
    root: {
      color: theme.colors.text.primary,
    },
    table: {
      marginBottom: '20px',
    },
    tableInner: {},
    cell: {
      height: theme.spacing(9) + 2,
      boxSizing: 'border-box',
    },
    row: {},
    selectedRow: {
      backgroundColor: theme.colors.pageElements.table.rowSelected,
      '& $actionsCell': {
        backgroundColor: theme.colors.pageElements.table.rowSelected,
      },
    },
    form: {
      paddingTop: theme.spacing(6),
      width: '100%',
      '& .formio-component-submit': {
        display: 'inline-block',
        marginRight: theme.spacing(3),
      },
      '& .formio-component-cancel': {
        display: 'inline-block',
      },
    },
    modal: {
      'max-width': theme.spacing(120),
      width: theme.spacing(120),
      [theme.breakpoints.down('tabletL')]: {
        width: '100%',
        maxWidth: '100%',
      },
    },
    deleteModalButton: {
      marginRight: theme.spacing(3),
      display: 'inline-block',

      [theme.breakpoints.down('tabletL')]: {
        marginRight: 0,
        width: '100%',

        '& button': {
          width: '100%',
        },
      },
    },
    deleteConfirmationRoot: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    deleteModalTitle: {
      marginBottom: theme.spacing(8),
      marginTop: theme.spacing(3),
      [theme.breakpoints.down('tabletL')]: {
        textAlign: 'center',
        marginBottom: theme.spacing(6),
      },
    },
    actionsCell: {
      padding: theme.spacing(2),
      background: theme.colors.layout.backgroundPrimary,
      '& button': {
        position: 'absolute',
        right: theme.spacing(2),
      },
      [theme.breakpoints.down('tabletL')]: {
        textAlign: 'right',
        paddingTop: theme.spacing(1.5),
        paddingBottom: theme.spacing(1.5),
      },
    },
    addButton: {
      [theme.breakpoints.down('tabletL')]: {
        marginTop: theme.spacing(1),
      },
    },
    selectionCheckboxLabel: {
      padding: 0,
      margin: 0,
    },
    selectionCheckboxRoot: {
      padding: 0,
      margin: 0,
    },
    selectionCheckbox: {
      [theme.breakpoints.down('tabletL')]: {
        position: 'absolute',
        top: 0,
        right: 0,
      },
    },
    searchInput: {
      marginTop: theme.spacing(2),
      marginBottom: theme.spacing(2),

      [theme.breakpoints.down('tabletL')]: {
        display: 'none',
      },
    },
    deleteConfirmationNo: {
      [theme.breakpoints.down('tabletL')]: {
        marginBottom: theme.spacing(4),
      },
    },
  });
};
