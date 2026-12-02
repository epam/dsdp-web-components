import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing, borders }: Theme) => createStyles({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: spacing(2),
    paddingTop: spacing(3),
    paddingBottom: spacing(3),
    paddingLeft: spacing(3),
    paddingRight: spacing(3),
    borderRadius: borders.radius2,
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundWarning,
  },
  icon: {
    flexShrink: 0,
    fill: colors.additional.yellow300,
  },
  time: {
    color: colors.text.primary,
  },
});

export default styles;