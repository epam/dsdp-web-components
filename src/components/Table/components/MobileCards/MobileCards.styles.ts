import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  root: {
    width: '100%',
    overflowWrap: 'break-word',
    marginBottom: spacing(1),
  },
  emptyList: {
    marginTop: spacing(1),
    padding: spacing(2),
    border: `1px solid ${colors.pageElements.table.mobileCard.border}`,
    borderRadius: colors.pageElements.table.mobileCard.corner,
    overflowWrap: 'break-word',
  },
  emptyPlaceholder: {
    marginTop: spacing(1),
  },
});

export default styles;
