import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing, colors }: Theme) => createStyles({
  card: {
    position: 'relative',
    marginTop: spacing(1),
    padding: `${spacing(1)}px 0`,
    border: `1px solid ${colors.pageElements.table.mobileCard.border}`,
    borderRadius: colors.pageElements.table.mobileCard.corner,
    overflowWrap: 'break-word',
  },
  cardContent: {
    padding: spacing(2),
  },
  cardProperty: {
    color: colors.pageElements.table.cell.name,
    marginBottom: spacing(1),
  },
});

export default styles;
