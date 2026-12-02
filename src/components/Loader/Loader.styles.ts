import { createStyles, Theme } from '@material-ui/core';

const standardLayoutStyles = (theme: Theme) => createStyles({
  '@keyframes rotation': {
    '0%': {
      transform: 'rotate(0)',
    },
    '100%': {
      transform: 'rotate(360deg)',
    },
  },
  root: {
    position: 'fixed',
    background: theme.colors.pageElements.loader.overlay,
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    transition: 'opacity .7s ease-in-out .5s',
  },
  whiteStroke: {
    display: 'block',
    width: 134,
    height: 134,
    background: theme.colors.pageElements.loader.body,
    position: 'absolute',
    zIndex: 1,
  },
  rotatableUnitOverflow: {
    display: 'block',
    width: 134,
    height: 134,
    position: 'absolute',
    zIndex: 2,
    overflow: 'hidden',
    background: theme.colors.pageElements.loader.body,
  },
  rotatableUnit: {
    display: 'block',
    width: 130,
    height: 130,
    position: 'absolute',
    borderRadius: '50%',
    animationName: '$rotation',
    animationDuration: '2s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    '&:after': {
      content: '""',
      position: 'absolute',
      width: 110,
      height: 110,
      top: '-55px',
      left: 11,
      borderRadius: '50%',
      background: theme.colors.pageElements.loader.rotationUnit,
      zIndex: 5,
    },
  },
  loaderBorder: {
    zIndex: 3,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: 140,
    height: 140,
    zIndex: 3,
    '& div': {
      height: '120px',
      width: '120px',
      '& svg': {
        height: '120px',
        width: '120px',
        fill: theme.colors.pageElements.loader.body,
        '& path': {
          fill: theme.colors.pageElements.loader.body,
        },
      },
    },
  },
  hide: {
    display: 'none !important',
  },
  loaderBox: {
    display: 'flex',
  },
  description: {
    maxWidth: 640,
    marginTop: theme.spacing(2),
    padding: theme.spacing(1),
    background: theme.colors.pageElements.loader.descriptionBackground,
    border: theme.colors.pageElements.loader.descriptionCorner,
    color: theme.colors.pageElements.loader.descriptionText,
    wordBreak: 'break-word',
    textAlign: 'center',
  },
  hidden: {
    display: 'none',
  },
});

export default standardLayoutStyles;
