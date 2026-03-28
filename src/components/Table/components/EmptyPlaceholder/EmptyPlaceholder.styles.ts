import { createStyles, Theme } from '@material-ui/core';
import type { EmptyPlaceholderProps } from './EmptyPlaceholder';

const styles = ({
  colors, spacing, breakpoints,
}: Theme) => createStyles({
  root: {
    [breakpoints.down('tabletL')]: {
      border: `1px solid ${colors.pageElements.table.mobileCard.border}`,
      borderRadius: colors.pageElements.table.mobileCard.corner,
      padding: spacing(2),
    },
  },
  placeholderText: (props: EmptyPlaceholderProps) => ({
    color: colors.text.secondary,
    marginTop: spacing(1),
    width: 'max-content',
    ...(props.emptyPlaceholderInline ? {
      display: 'inline-block',
    } : {}),
    [breakpoints.down('tabletL')]: {
      width: 'fit-content',
    },
  }),
});

export default styles;
