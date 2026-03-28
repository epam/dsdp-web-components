import { createStyles, Theme } from '@material-ui/core';

const styles = ({
  spacing, breakpoints,
}: Theme) => createStyles({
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
  button: {
    marginTop: spacing(2),
    '& button': {
      width: '100%',
    },
    '&&': {
      '& span': {
        backgroundColor: 'inherit',
      },
    },
  },
  closeText: {
    marginLeft: spacing(1),
  },
});

export default styles;
