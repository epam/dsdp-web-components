import { createStyles } from '@material-ui/core';
import { Theme } from '@material-ui/core/styles';

const BORDER_WIDTH = 2;

export const outlinedSecondaryStyles = (
  gradient: string,
  layoutBackgroundPrimaryColor: string,
  isCssFunc?: boolean,
) => ({
  borderWidth: BORDER_WIDTH,
  borderColor: 'transparent',
  backgroundImage: `linear-gradient(${layoutBackgroundPrimaryColor}, ${layoutBackgroundPrimaryColor}),
  ${isCssFunc ? gradient : `linear-gradient(to right, ${gradient}, ${gradient})`}`,
});

const styles = ({
  colors,
  spacing,
  typography,
  flags,
  borders,
}: Theme) => createStyles({
  root: {
    ...typography.textSmall,
    textTransform: 'none',
    borderRadius: spacing(5),
    boxShadow: 'none',
  },
  label: {},
  containedPrimary: {
    padding: 0,
    backgroundColor: colors.controls.button.primary.enabled.fill,
    color: colors.controls.button.primary.enabled.name,
    transition: 'background-color 150ms ease-in',
    '& $label': {
      padding: `${spacing(1)}px ${spacing(3)}px`,
    },
    '&:hover': {
      background: colors.controls.button.primary.hovered.fill,
      color: colors.controls.button.primary.hovered.name,
      boxShadow: 'none',
      transition: 'background 150ms ease-in',
    },
    '&:disabled': {
      color: colors.controls.button.primary.disabled.name,
      backgroundColor: colors.controls.button.primary.disabled.fill,
    },
    '&:active:not([disabled])': {
      background: colors.controls.button.primary.pressed.fill,
      color: colors.controls.button.primary.pressed.name,
      transition: 'background-color 150ms ease-in',
    },
  },
  outlinedSecondary: {
    padding: 0,
    color: colors.controls.button.secondary.enabled.name,
    borderColor: colors.controls.button.secondary.enabled.stroke,
    backgroundColor: colors.controls.button.secondary.enabled.fill,
    backgroundOrigin: 'border-box',
    borderWidth: BORDER_WIDTH,
    '& $label': {
      ...typography.accentSmall,
      padding: `${spacing(1) - BORDER_WIDTH}px ${spacing(3) - BORDER_WIDTH}px`,
      // backgroundColor: colors.layout.backgroundPrimary,
      borderRadius: spacing(5),
    },
    '&:hover': {
      color: colors.controls.button.secondary.hovered.name,
      borderColor: flags.boxStyle === 'full' ? colors.controls.button.secondary.hovered.stroke : 'transparent',
      backgroundImage: flags.boxStyle === 'stroke' ? colors.controls.button.secondary.hovered.stroke : 'none',
      backgroundColor: flags.boxStyle === 'full'
        ? colors.controls.button.secondary.hovered.fill
        : colors.layout.backgroundPrimary,
      borderWidth: BORDER_WIDTH,
      '& $label': {
        backgroundColor: flags.boxStyle === 'full'
          ? colors.controls.button.secondary.hovered.fill
          : colors.layout.backgroundPrimary,
      },
    },
    '&:disabled': {
      color: colors.controls.button.secondary.disabled.name,
    },
    '&:active:not([disabled])': {
      borderColor: colors.controls.button.secondary.pressed.stroke,
      backgroundColor: flags.boxStyle === 'full'
        ? colors.controls.button.secondary.pressed.fill
        : colors.layout.backgroundPrimary,
    },
  },
  tertiary: {
    padding: 0,
    backgroundColor: colors.controls.button.tertiary.enabled.fill,
    color: colors.controls.button.tertiary.enabled.name,
    // transition: 'background-color 300ms ease-in',
    '& $label': {
      padding: `${spacing(1)}px ${spacing(3)}px`,
    },
    '&:hover': {
      background: colors.controls.button.tertiary.hovered.fill,
      color: colors.controls.button.tertiary.hovered.name,
      boxShadow: 'none',
      // transition: 'background 300ms ease-in',
    },
    '&:disabled': {
      color: colors.controls.button.tertiary.disabled.name,
      backgroundColor: colors.controls.button.tertiary.disabled.fill,
    },
    '&:active:not([disabled])': {
      background: colors.controls.button.tertiary.pressed.fill,
      color: colors.controls.button.tertiary.pressed.name,
      // transition: 'background-color 300ms ease-in',
    },
  },
  sizeSmall: {
    ...typography.textTiny,
    '& $label': {
      padding: `${spacing(0.5)}px ${spacing(2)}px`,
    },
  },
  sizeLarge: {
    ...typography.h6,
    '& $label': {
      padding: `${spacing(2)}px ${spacing(4)}px`,
    },
  },
  outlinedSizeSmall: {
    '& $label': {
      ...typography.textTiny,
      padding: `${spacing(0.5) - BORDER_WIDTH}px ${spacing(2) - BORDER_WIDTH}px`,
    },
  },
  outlinedSizeLarge: {
    '& $label': {
      ...typography.h6,
      padding: `${spacing(2) - BORDER_WIDTH}px ${spacing(4) - BORDER_WIDTH}px`,
    },
  },
  text: {
    '&&': { textDecoration: 'none' },
    padding: 0,
    borderRadius: borders.radius3,
    color: colors.controls.buttonText.enabled.name,
    '& .MuiButton-label': {
      textAlign: 'left',
    },
    '& svg > path': {
      fill: colors.controls.buttonText.enabled.name,
    },
    '&&&:hover': {
      textDecoration: 'none',
      color: colors.controls.buttonText.hovered.name,
      '& .MuiButton-label': {
        color: colors.controls.buttonText.hovered.name,
      },
      backgroundColor: colors.controls.buttonText.hovered.fill,
      '& svg > path': {
        fill: colors.controls.buttonText.hovered.name,
      },
    },
  },
  iconSizeSmall: {
    '&:hover': {
      // backgroundColor: colors.layout.backgroundPrimary,
      textDecoration: 'underline',
      textUnderlinePosition: 'under',

      '& path': {
        // fill: colors.text.primary,
        fillOpacity: 1,
      },
    },
  },
  fullWidth: {
    width: '100%',
  },
  link: {
    '& path': {
      fill: colors.controls.buttonText.enabled.name,
    },
    '& .MuiButton-label': {
      color: colors.controls.buttonText.enabled.name,
    },
    ...typography.accentRegular,
    padding: spacing(1, 2),
    '&.MuiButton-sizeSmall': {
      padding: spacing(0.5, 1),
      ...typography.accentSmall,
    },
  },
});

export default styles;
