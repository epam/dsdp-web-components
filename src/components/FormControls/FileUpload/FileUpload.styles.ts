import { createStyles, Theme } from '@material-ui/core';

const styles = ({ spacing }: Theme) => createStyles({
  root: {
    width: '100%',
    maxWidth: 768,
  },
  fileList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: spacing(2),
    marginBottom: spacing(2),
  },
});

export default styles;
