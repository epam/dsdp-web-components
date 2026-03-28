import { createStyles, Theme } from '@material-ui/core';
import zIndex from '@material-ui/core/styles/zIndex';

const styles = ({
  colors, spacing, breakpoints, typography,
}: Theme) => createStyles({
  root: {
    display: 'flex',
    alignItems: 'flex-start',
    borderRadius: colors.pageElements.flyOutNotifications.corner,
    padding: spacing(3),
    marginBottom: spacing(3),
    position: 'relative',
    zIndex: zIndex.snackbar,
  },
  plain: {
    padding: `${spacing(2)}px ${spacing(3)}px`,
    zIndex: 1,
    '& $message': {
      marginTop: spacing(1.5),
    },
  },
  title: {
    color: colors.pageElements.flyOutNotifications.title,
  },
  plainMessage: {
    ...typography.textRegular,
  },
  notification: {
    boxSizing: 'border-box',
    boxShadow: colors.pageElements.flyOutNotifications.dropdownMenuShadow,
    width: spacing(77),
    [breakpoints.down('tabletL')]: {
      width: '100%',
      minWidth: spacing(48),
      display: 'block',
      padding: spacing(2),
    },
  },
  info: {
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundInfo,
    outline: `1px solid ${colors.pageElements.flyOutNotifications.strokeInfo}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.pageElements.flyOutNotifications.backgroundInfo,
      },
    },
  },
  error: {
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundError,
    outline: `1px solid ${colors.pageElements.flyOutNotifications.strokeError}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.pageElements.flyOutNotifications.backgroundError,
      },
    },
  },
  warning: {
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundWarning,
    outline: `1px solid ${colors.pageElements.flyOutNotifications.strokeWarning}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.pageElements.flyOutNotifications.backgroundWarning,
      },
    },
  },
  success: {
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundSuccess,
    outline: `1px solid ${colors.pageElements.flyOutNotifications.strokeSuccess}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.pageElements.flyOutNotifications.backgroundSuccess,
      },
    },
  },
  service: {
    backgroundColor: colors.pageElements.flyOutNotifications.backgroundService,
    outline: `1px solid ${colors.pageElements.flyOutNotifications.strokeService}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.pageElements.flyOutNotifications.backgroundService,
      },
    },
  },
  messageStatus: {
    backgroundColor: colors.layout.backgroundSecondary,
    outline: `1px solid ${colors.base.grey600}`,
    '& $button': {
      '& span': {
        backgroundColor: colors.layout.backgroundSecondary,
      },
    },
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    wordWrap: 'break-word',
    overflowWrap: 'anywhere',
    alignSelf: 'center',
  },
  message: {
    marginTop: spacing(1),
    color: colors.pageElements.flyOutNotifications.description,
  },
  close: {
    marginLeft: spacing(2),
    alignSelf: 'flex-start',

    [breakpoints.down('tabletL')]: {
      display: 'flex',
      margin: 0,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      marginTop: spacing(2),
    },
  },
  icon: {
    marginRight: spacing(2),
    fontSize: 26,
    [breakpoints.down('tabletL')]: {
      float: 'left',
    },
  },
  button: {
    marginTop: spacing(2),
    '& button': {
      width: '100%',
    },
  },
});

export default styles;
