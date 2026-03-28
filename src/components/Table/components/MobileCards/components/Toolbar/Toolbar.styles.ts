import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  root: {
    padding: `${spacing(1)}px ${spacing(2)}px ${spacing(1)}px ${spacing(3)}px`,
    border: `1px solid ${colors.pageElements.table.toolbar.border}`,
    borderRadius: colors.pageElements.table.toolbar.corner,
  },
  searchIcon: {
    marginLeft: spacing(3),
  },
  searchInput: {
    width: '100%',
    padding: 0,
    '& .MuiInput-root.MuiInput-formControl': {
      padding: `${spacing(1)}px 0px`,
      marginLeft: `-${spacing(1)}px`,
      marginRight: `-${spacing(1)}px`,
      outline: 'none',

      '&:before': {
        borderBottomWidth: '0 !important',
      },
    },
  },
});

export default styles;
