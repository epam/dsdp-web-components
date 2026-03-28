import { createMuiTheme } from '@material-ui/core/styles';
import getReapopTheme from '../theme'; // adjust the import path to your actual file

describe('getReapopTheme', () => {
  it('should return correct styles for large screens', () => {
    const theme = createMuiTheme();
    const reapopTheme = getReapopTheme(theme, false);

    expect(reapopTheme.container('bottom-center', false)).toEqual({
      position: 'fixed',
      zIndex: theme.zIndex.snackbar,
      top: theme.spacing(8),
      right: theme.spacing(4),
    });
  });

  it('should return correct styles for small screens', () => {
    const theme = createMuiTheme();
    const reapopTheme = getReapopTheme(theme, true);

    expect(reapopTheme.container('bottom-center', false)).toEqual({
      position: 'fixed',
      zIndex: theme.zIndex.snackbar,
      bottom: theme.spacing(1),
      left: '50%',
      transform: 'translateX(-50%)',
    });
  });
});
