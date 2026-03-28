import zIndex from '@material-ui/core/styles/zIndex';
import { Theme } from '@material-ui/core';
import { Theme as ReapopTheme } from 'reapop';

const getReapopTheme: (
  theme: Theme, isSmallScreen: boolean) => ReapopTheme = (theme: Theme, isSmallScreen: boolean) => {
  let cssStyles: React.CSSProperties = {
    top: theme.spacing(8),
    right: theme.spacing(4),
  };
  if (isSmallScreen) {
    cssStyles = {
      bottom: theme.spacing(1),
      left: '50%',
      transform: 'translateX(-50%)',
    };
  }
  return ({
    container: () => ({
      position: 'fixed',
      zIndex: zIndex.snackbar,
      ...cssStyles,
    }),
    notification: () => ({}),
    notificationDismissIcon: () => ({}),
    notificationIcon: () => ({}),
    notificationImageContainer: () => ({}),
    notificationImage: () => ({}),
    notificationMeta: () => ({}),
    notificationTitle: () => ({}),
    notificationMessage: () => ({}),
    notificationButtons: () => ({}),
    notificationButton: () => ({}),
    notificationButtonText: () => ({}),
  });
};

export default getReapopTheme;
