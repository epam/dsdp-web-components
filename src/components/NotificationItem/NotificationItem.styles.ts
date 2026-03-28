import { createStyles, Theme } from '@material-ui/core';

const styles = ({
  colors,
  spacing,
  flags,
  breakpoints,
}: Theme) => createStyles({
  root: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: `1fr ${spacing(40)}px`,
    paddingTop: spacing(3),
    paddingRight: spacing(2),
    paddingBottom: spacing(3),
    paddingLeft: spacing(4),
    [breakpoints.down('tabletL')]: {
      gridTemplateColumns: 'unset',
      padding: spacing(2),
    },
    gridGap: spacing(2),
    marginBottom: colors.pageElements.notificationCard.rowsDistance,
    background: colors.pageElements.notificationCard.background,
    borderRadius: colors.pageElements.notificationCard.corner,
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      width: '100%',
      borderBottom: flags.boxStyle === 'stroke' ? `2px solid ${colors.pageElements.notificationCard.stroke}` : 'none',
    },
  },
  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
    columnGap: spacing(2),
    rowGap: spacing(1),
    [breakpoints.down('tabletL')]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },
  messageWrapper: {
    marginTop: spacing(1),
  },
  btnWrapper: {
    alignSelf: 'flex-end',
    justifySelf: 'flex-end',
    [breakpoints.down('tabletL')]: {
      alignSelf: 'flex-start',
      justifySelf: 'flex-start',
    },
  },
  messageWrapperClosed: {
    overflow: 'hidden',
    position: 'relative',
    maxHeight: spacing(12),
    [breakpoints.down('tabletL')]: {
      maxHeight: spacing(18),
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      right: 0,
      height: '45%',
      bottom: 0,
      background: colors.pageElements.notificationCard.fadingOverlay,
      pointerEvents: 'none',
    },
    '& $message': {
      marginTop: spacing(1),
    },
  },
  label: {
    color: colors.pageElements.indicator.text,
    backgroundColor: colors.pageElements.indicator.fill,
    borderRadius: colors.pageElements.indicator.corner,
    padding: `${spacing(0.5)}px ${spacing(2)}px`,
    textTransform: 'uppercase',
  },
  message: {
    marginTop: spacing(2),
    wordBreak: 'break-word',
  },
  iconActive: {
    transform: 'rotate(180deg)',
  },
});

export default styles;
