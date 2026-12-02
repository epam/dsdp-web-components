import { createStyles, Theme } from '@material-ui/core';

import cancelIcon from '#web-components/assets/icons/cancel.svg?url';
import cancelHoverIcon from '#web-components/assets/icons/cancelBlack.svg?url';

import { BORDER_WIDTH, getGradientStroke, getStrokeFootprint } from '#web-components/components/Button/Button.styles';

import { COMPONENT_CLASSES } from '../../constants';

// Opt-in: a theme that sets `sizes.controls.button.strokeWidth` sizes formio buttons by the same (medium) tokens as
// `Button`. Returns style fragments to spread over the legacy ones, or null for themes that keep the legacy size.
const getMediumSizing = ({ sizes, typography }: Theme) => {
  const medium = sizes?.controls?.button?.medium;
  if (!sizes?.controls?.button?.strokeWidth || !medium) {
    return null;
  }
  return {
    typography: typography.buttonMedium,
    stroke: getStrokeFootprint(sizes),
    padding: { padding: medium.padding },
    // `inset` is the part of the radius taken by the border of the wrapper
    radius: (inset = 0) => (medium.radius === undefined ? {} : { borderRadius: medium.radius - inset }),
  };
};

const buildButtonStyles = ({
  colors, typography, spacing, flags,
}: Theme, medium: ReturnType<typeof getMediumSizing>, gradient: ReturnType<typeof getGradientStroke>) => ({
  '.formio-component-button:not(:has(button))': {
    display: 'none',
  },
  [`.${COMPONENT_CLASSES.buttonPrimaryComponent}, .${COMPONENT_CLASSES.buttonSecondaryComponent}`]: {
    '& .button-icon-right': {
      display: 'none',
    },
    '& .btn.btn:not(.editRow):not(.removeRow)': {
      ...typography.h6,
      boxShadow: 'none !important',
      border: 'none',
      textTransform: 'none',
      ...medium?.typography,
      borderRadius: 40,
      ...medium?.radius(),
      borderColor: 'initial',
      '&:disabled': {
        opacity: 1,
        borderColor: 'initial',
      },
    },
    '& .btn.editRow, .btn.removeRow': {
      ...typography.textRegular,
      cursor: 'pointer',
      '&.btn-danger': {
        backgroundColor: 'rgba(0, 0, 0, 0)',
        borderColor: 'rgba(0, 0, 0, 0)',
      },
    },
  },
  [`div.${COMPONENT_CLASSES.buttonPrimaryComponent}`]: {
    '& .btn.btn:not(.editRow):not(.removeRow)': {
      padding: `${spacing(2)}px ${spacing(4)}px`,
      ...medium?.padding,
      ...medium?.stroke,
      backgroundColor: `${colors.controls.button.primary.enabled.fill}!important`,
      color: colors.controls.button.primary.enabled.name,
      '&:hover:not([disabled])': {
        background: `${colors.controls.button.primary.hovered.fill} !important`,
        color: colors.controls.button.primary.hovered.name,
        transition: 'background-color 1000ms ease-in',
      },
      '&:disabled': {
        ...(medium && { borderColor: 'transparent' }),
        color: colors.controls.button.primary.disabled.name,
        backgroundColor: `${colors.controls.button.primary.disabled.fill} !important`,
      },
      '&:active:not([disabled])': {
        background: `${colors.controls.button.primary.pressed.fill} !important`,
        color: colors.controls.button.primary.pressed.name,
        transition: 'background-color 1000ms ease-in',
      },
    },
  },
  [`div.${COMPONENT_CLASSES.buttonSecondaryComponent}`]: {
    color: colors.controls.button.secondary.enabled.name,
    borderColor: colors.controls.button.secondary.enabled.stroke,
    ...gradient?.base,
    backgroundOrigin: 'border-box',
    borderWidth: BORDER_WIDTH,
    width: 'fit-content',
    cursor: 'pointer',
    borderStyle: 'solid',
    borderRadius: spacing(5),
    ...medium?.radius(),
    '&:hover:not(.button-disabled):not(:active)': {
      color: colors.controls.button.secondary.hovered.name,
      borderColor: flags.boxStyle === 'full' ? colors.controls.button.secondary.hovered.stroke : 'transparent',
      ...gradient?.transparentBorder,
      backgroundImage: flags.boxStyle === 'stroke' ? colors.controls.button.secondary.hovered.stroke : 'none',
      borderWidth: BORDER_WIDTH,

      '& .btn.btn:not(.editRow):not(.removeRow)': {
        background: `${
          flags.boxStyle === 'full' ? colors.controls.button.secondary.hovered.fill : colors.layout.backgroundPrimary
        } !important`,
        padding: `${spacing(2) - BORDER_WIDTH}px ${spacing(4) - BORDER_WIDTH}px`,
        ...medium?.padding,
        color: colors.controls.button.secondary.enabled.name,
        // the gradient button gets a dark hover fill, so the label switches to the hovered colour
        ...(gradient && { color: colors.controls.button.secondary.hovered.name }),
      },
    },
    '&:active:not(.button-disabled)': {
      color: colors.controls.button.secondary.pressed.name,
      borderColor: colors.controls.button.secondary.pressed.stroke,
      ...gradient?.transparentBorder,
      '& .btn.btn:not(.editRow):not(.removeRow)': {
        background: `${
          flags.boxStyle === 'full' ? colors.controls.button.secondary.pressed.fill : colors.layout.backgroundPrimary
        } !important`,
        color: colors.controls.button.secondary.pressed.name,
      },
    },
    '&.button-disabled': {
      color: colors.controls.button.secondary.disabled.name,
      borderColor: colors.controls.button.secondary.disabled.stroke,
      ...gradient?.disabled,
      '& .btn.btn:not(.editRow):not(.removeRow)': {
        color: colors.controls.button.secondary.disabled.name,
      },
    },
    '& .btn.btn:not(.editRow):not(.removeRow)': {
      padding: `${spacing(2) - BORDER_WIDTH}px ${spacing(4) - BORDER_WIDTH}px`,
      ...medium?.padding,
      ...medium?.radius(BORDER_WIDTH),
      background: `${colors.layout.backgroundPrimary} !important`,
      color: colors.controls.button.secondary.enabled.name,
    },
  },
  [`div.${COMPONENT_CLASSES.buttonCancelComponent}`]: {
    width: 'fit-content',
  },
  [`.btn.${COMPONENT_CLASSES.buttonCancelComponent}`]: {
    ...typography.accentRegular,
    backgroundColor: `${colors.layout.backgroundPrimary} !important`,
    color: `${colors.controls.buttonText.enabled.name} !important`,
    border: 'none !important',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: spacing(4),
    padding: `${spacing(2)}px ${spacing(4)}px`,
    paddingLeft: spacing(8),

    '&:before': {
      content: `url("${cancelIcon}")`,
      position: 'relative',
      top: 3,
      left: `-${spacing(6)}px`,
      width: 0,
      overflow: 'visible',
    },

    '&:hover:not([disabled])': {
      backgroundColor: `${colors.controls.buttonText.hovered.fill} !important`,
      color: `${colors.controls.buttonText.hovered.name} !important`,
      background: colors.controls.buttonText.hovered.fill,
      '&:before': {
        content: `url("${cancelHoverIcon}")`,
      },
    },
    '&:active:not([disabled])': {
      backgroundColor: `${colors.controls.buttonText.pressed.fill} !important`,
      color: `${colors.controls.buttonText.pressed.name} !important`,
    },

    '&:focus': {
      boxShadow: 'none',
    },

    '& .button-icon-right': {
      display: 'none',
    },
  },
}) as Record<string, unknown>;

export const createButtonStyles = (theme: Theme) => buildButtonStyles(
  theme,
  getMediumSizing(theme),
  getGradientStroke(theme.colors),
);

export default (theme: Theme) => createStyles({
  '@global': createButtonStyles(theme),
});
