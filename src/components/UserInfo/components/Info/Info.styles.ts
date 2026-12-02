import { createStyles, Theme } from '@material-ui/core';

const styles = ({ colors, spacing }: Theme) => createStyles({
  container: {},
  caption: {
    color: colors.pageElements.profileCard.infoText,
    marginBottom: spacing(1),
  },
  text: {
    color: colors.pageElements.profileCard.infoText,
  },
  textSecondary: {
    color: colors.pageElements.profileCard.infoLabel,
  },
});

export default styles;
