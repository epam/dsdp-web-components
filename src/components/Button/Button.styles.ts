import { createStyles } from '@material-ui/core';
import { Theme } from '@material-ui/core/styles';

export const BORDER_WIDTH = 2;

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

// Opt-in theme options (all optional, so themes without them render exactly as before)

// `colors.controls.button.secondary.style: 'gradient'` + `gradient`: the stroke of the secondary button is a gradient.
// CSS cannot put a gradient into `border-color`, so it is a ring drawn by a pseudo-element, masked down to a frame.
// Returns style fragments to spread over the solid-stroke styles, or null when the theme does not opt in.
export const getGradientStroke = (colors: Theme['colors']) => {
  const { style, gradient, disabled } = colors.controls.button.secondary;
  if (style !== 'gradient' || !gradient) {
    return null;
  }
  const transparentBorder = { borderColor: 'transparent' };
  return {
    transparentBorder,
    base: {
      ...transparentBorder,
      position: 'relative' as const,
      '&::before': {
        content: '""',
        position: 'absolute' as const,
        inset: `-${BORDER_WIDTH}px`,
        padding: `${BORDER_WIDTH}px`,
        borderRadius: 'inherit',
        background: gradient,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        maskComposite: 'exclude',
        pointerEvents: 'none' as const,
      },
    },
    disabled: { ...transparentBorder, '&::before': { background: disabled.stroke } },
  };
};

// `sizes.controls.button.strokeWidth`: buttons follow the Figma sizes, where the stroke is part of every size
// (primary gets a transparent stroke of the same width, so it is as tall as the secondary).
export const getStrokeFootprint = (sizes: Theme['sizes'] | undefined) => {
  const width = sizes?.controls?.button?.strokeWidth;
  return width ? { border: `${width}px solid transparent` } : {};
};

// `sizes.controls.button.<size>.radius`: corner radius per button size
const getRadius = (radius?: number) => (radius === undefined ? {} : { borderRadius: radius });

const styles = ({
  colors,
  spacing,
  typography,
  flags,
  borders,
  sizes,
}: Theme) => createStyles({
  root: {
    textTransform: 'none',
    ...(typography.buttonMedium ?? typography.textSmall),
    borderRadius: colors.controls.button?.corner ? colors.controls.button?.corner : spacing(5),
    ...getRadius(sizes?.controls?.button?.medium?.radius),
    boxShadow: 'none',
  },
  label: {},
  containedPrimary: {
    padding: 0,
    ...getStrokeFootprint(sizes),
    backgroundColor: colors.controls.button.primary.enabled.fill,
    color: colors.controls.button.primary.enabled.name,
    transition: 'background-color 150ms ease-in',
    '& $label': {
      padding: sizes?.controls?.button?.medium?.padding ?? `${spacing(1)}px ${spacing(3)}px`,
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
    ...getGradientStroke(colors)?.base,
    backgroundColor: colors.controls.button.secondary.enabled.fill,
    backgroundOrigin: 'border-box',
    borderWidth: BORDER_WIDTH,
    '& $label': {
      ...(typography.buttonMedium ?? typography.accentSmall),
      padding: sizes?.controls?.button?.medium?.padding
        ?? `${spacing(1) - BORDER_WIDTH}px ${spacing(3) - BORDER_WIDTH}px`,
      // backgroundColor: colors.layout.backgroundPrimary,
      borderRadius: spacing(5),
    },
    '&:hover': {
      color: colors.controls.button.secondary.hovered.name,
      borderColor: flags.boxStyle === 'full' ? colors.controls.button.secondary.hovered.stroke : 'transparent',
      ...getGradientStroke(colors)?.transparentBorder,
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
      ...getGradientStroke(colors)?.disabled,
    },
    '&:active:not([disabled])': {
      borderColor: colors.controls.button.secondary.pressed.stroke,
      ...getGradientStroke(colors)?.transparentBorder,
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
    ...(typography.buttonSmall ?? typography.textTiny),
    ...getRadius(sizes?.controls?.button?.small?.radius),
    '& $label': {
      padding: sizes?.controls?.button?.small?.padding ?? `${spacing(0.5)}px ${spacing(2)}px`,
    },
  },
  sizeLarge: {
    ...(typography.buttonBig ?? typography.h6),
    ...getRadius(sizes?.controls?.button?.large?.radius),
    '& $label': {
      padding: sizes?.controls?.button?.large?.padding ?? `${spacing(2)}px ${spacing(4)}px`,
    },
  },
  outlinedSizeSmall: {
    '& $label': {
      ...(typography.buttonSmall ?? typography.textTiny),
      padding: sizes?.controls?.button?.small?.padding
        ?? `${spacing(0.5) - BORDER_WIDTH}px ${spacing(2) - BORDER_WIDTH}px`,
    },
  },
  outlinedSizeLarge: {
    '& $label': {
      ...(typography.buttonBig ?? typography.h6),
      padding: sizes?.controls?.button?.large?.outlinedPadding
        ?? `${spacing(2) - BORDER_WIDTH}px ${spacing(4) - BORDER_WIDTH}px`,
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
