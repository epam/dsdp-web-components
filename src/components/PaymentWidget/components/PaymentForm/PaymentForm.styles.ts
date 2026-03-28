import { Theme, createStyles } from '@material-ui/core';

const styles = ({ spacing }: Theme) => createStyles({
  root: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: spacing(3),
  },
  form: {
    width: '100%',
  },
  payButton: {
    marginTop: spacing(4),
  },
});

export default styles;
