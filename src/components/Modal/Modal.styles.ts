import { createStyles, Theme } from '@material-ui/core';
import type { ModalProps } from './Modal';

const styles = (theme: Theme) => createStyles({
  paper: {
    padding: ({ noPadding }: ModalProps) => (noPadding ? 0 : theme.spacing(10)),
    paddingRight: ({ noPadding }: ModalProps) => (noPadding ? 0 : theme.spacing(8)),
    maxWidth: ({ fullScreen }: ModalProps) => (fullScreen ? '100%' : theme.spacing(120)),
    width: ({ fullScreen }: ModalProps) => (fullScreen ? '100%' : theme.spacing(120)),
    backgroundColor: theme.colors.layout.backgroundPrimary,
    textAlign: ({ isPopUp }: ModalProps) => (isPopUp ? 'center' : 'initial'),
    borderRadius:
      theme.flags.boxStyle === 'stroke' ? 0 : theme.borders.radius3,

    [theme.breakpoints.down('tabletL')]: {
      paddingTop: () => theme.spacing(3),
      paddingRight: () => theme.spacing(3) - 2,
      paddingBottom: () => theme.spacing(3),
      paddingLeft: () => theme.spacing(3) - 2,
      margin: ({ fullScreen }: ModalProps) => (fullScreen ? 0 : theme.spacing(2) + 4),
      borderRadius:
      ({ fullScreen }: ModalProps) => (theme.flags.boxStyle === 'stroke' || fullScreen ? 0 : theme.borders.radius3),
    },
  },
  closeHeaderBtn: {
    position: 'absolute',
    right: `${theme.spacing(4)}px`,
    top: `${theme.spacing(4)}px`,

    [theme.breakpoints.down('tabletL')]: {
      top: theme.spacing(3),
    },
  },
  dialogActions: {
    justifyContent: ({ isPopUp }: ModalProps) => (isPopUp ? 'center' : 'flex-start'),
    marginTop: ({ isPopUp }: ModalProps) => (isPopUp ? theme.spacing(6) : theme.spacing(8)),
    padding: 0,
  },
  dialogTitle: {
    ...theme.typography.h2,
    padding: 0,
    paddingRight: theme.spacing(6),

    [theme.breakpoints.down('tabletL')]: {
      ...theme.typography.mobileH2,
    },
  },
  dialogContent: {
    padding: 0,
    paddingRight: ({ noPadding }: ModalProps) => (noPadding ? 0 : theme.spacing(2)),
    paddingLeft: ({ noPadding }: ModalProps) => (noPadding ? 0 : 2),
    paddingTop: ({ noPadding }: ModalProps) => (noPadding ? 0 : theme.spacing(1)),

    [theme.breakpoints.down('tabletL')]: {
      paddingTop: () => 0,
      paddingRight: () => 0,
      paddingLeft: () => 0,
      overflow: 'visible',
    },
  },
  submitBtn: {
    marginRight: theme.spacing(3),
  },
  icon: {
    marginBottom: theme.spacing(4),
  },
});

export default styles;
