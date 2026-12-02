// cspell:words DRDP mobiletext
const colorNotUsed = 'rgba(255, 255, 255, 0.00)';

const baseColors = {
  primary: '#0047FF',
  secondary: '#4A6292',
  blue300: '#8698C4',
  blue500: '#4B6BBD',
  blue800: '#19316D',
  blueTransparent200: 'rgba(33, 87, 222, 0.12)',
  blueTransparent300: '#D9DFF1',
  blueTransparent400: 'rgba(33, 87, 222, 0.24)',
  granite50: '#FFFFFF',
  white: '#FFFFFF',
  whiteTransparent800: 'rgba(255, 255, 255, 0.8)',
  grey50: '#FCFCFB',
  grey100: '#FBFAFA',
  grey200: '#D9DFF1',
  grey300: '#E2E7F9',
  grey500: '#D3D7E9',
  grey600: '#9EA1AF',
  grey700: '#6A6C75',
  grey900: '#0F1C43',
  greyTransparent200: colorNotUsed,
  greyTransparent400: colorNotUsed,
  greyTransparent600: 'rgba(106, 108, 117, 0.5)',
  black: '#0D0D0D',
  jetGrey50: '#FAFBFF',
  jetGrey100: '#EBF0FF',
  jetGrey150: '#D9DFF1',
  jetGrey200: '#C4CBDF',
  jetGrey300: '#A0A8C0',
  jetGrey400: '#7F87A0',
  jetGrey600: '#434D6D',
  granite100: '#F2F2F2',
  granite200: 'rgba(43, 54, 89, 0.5)',
};
const additionalColors = {
  red100: '#FFEDF0',
  red500: '#D9213C',
  teal500: '#2EC0C1',
  orange100: '#FFF1E6',
  orange500: '#E36702',
  yellow100: '#FFFCED',
  yellow300: '#debe21',
  yellow500: '#DEBE21',
  green100: '#EDFFF4',
  green500: '#25CC65',
  green600: '#1AA34F',
  royalBlue50: '#FAFBFF',
  royalBlue100: '#F1F4F9',
  royalBlue150: '#E0ECFF',
  royalBlue200: '#B4C7F7',
  royalBlue300: '#809FEF',
  royalBlue400: '#4F7AE6',
  royalBlue500: '#0047FF',
  royalBlue600: '#1843B1',
  royalBlue700: '#103183',
  royalBlue800: '#0A2056',
  royalBlue900: '#040E29',
  blue50: '#FAFCFF',
  blue100: '#F0FAFF',
  blue150: '#D7E3FC',
  blue200: '#B4CAF7',
  blue300: '#80A5EF',
  blue400: '#4F81E6',
  blue500: '#2C83A8',
  blue600: '#2060de',
  purple100: '#F0EDFF',
  purple500: '#4E31DE',
  purplyBlue100: '#F0EDFF',
  purplyBlue500: '#4E31DE',
};
const colors = {
  base: baseColors,
  additional: additionalColors,
  text: {
    primary: baseColors.black,
    secondary: baseColors.secondary,
    subtle: 'rgba(13, 13, 13, 0.50)',
    accent: baseColors.primary,
    accentBright: '#2160DE',
    error: '#FF0000',
    reversedPrimary: '#FFFFFF',
    reversedSecondary: 'rgba(255, 255, 255, 0.87)',
    highlight: 'linear-gradient(90deg, #0078C2 15%, #0047FF 50%, #8453D2 90%)',
  },
  gradients: {
    primary: 'linear-gradient(88deg, #0047FF 0%, #4A6292 100%)',
    secondary: colorNotUsed,
    tertiary: colorNotUsed,
    backgroundCabinet: `linear-gradient(180deg, ${baseColors.grey100} 10%, ${baseColors.granite50} 20%)`,
    notificationCardOverlay: 'linear-gradient(180deg, rgba(247, 248, 252, 0.00) 0%, #F7F8FC 75%)',
    borderHighlight: 'linear-gradient(90.38deg, rgba(0, 120, 194, 0.05) 5.07%, '
      + 'rgba(0, 71, 255, 0.05) 42.68%, rgba(132, 83, 210, 0.05) 65.81%)',
    borderAccent: 'linear-gradient(90.38deg, rgba(0, 120, 194, 1) 5.07%, '
      + 'rgba(0, 71, 255, 1) 42.68%, rgba(132, 83, 210, 1) 65.81%)',
  },
  icon: {
    primary: baseColors.black,
    secondary: baseColors.secondary,
    subtle: 'rgba(13, 13, 13, 0.50)',
    primaryHovered: baseColors.primary,
    hoverArea: 'rgba(75, 100, 189, 0.12)',
    accent: baseColors.primary,
    accentBright: '#2160DE',
    error: '#FF0000',
    reversedPrimary: '#FFFFFF',
    reversedSecondary: 'rgba(255, 255, 255, 0.84)',
    highlight: additionalColors.purple500,
  },
};

const borders = {
  radius5: 30,
  radius4: 24,
  radius3: 18,
  radius2: 12,
  radius1: 6,
  radiusHalfBlock: 3,
  radiusZero: 0,
};

const shadows = {
  dropShadow200: '0px 4px 10px 2px rgba(0, 0, 0, 0.25)',
  dropShadow300: '0px 4px 8px 0px rgba(62, 101, 173, 0.16)',
  dropShadow400: '0px 6px 18px 0px rgba(96, 104, 128, 0.16)',
};

const layout = {
  backgroundPrimary: colors.base.grey100,
  backgroundSecondary: colors.base.grey50,
  backgroundTertiary: colors.additional.royalBlue100,
  backgroundOutside: colors.base.grey100,
  backgroundGradient: 'background-gradient(#C026D3, #7C3AED, #0EA5E9, #10B981, #C026D3)',
  divider700: colors.base.black,
  divider500: colors.base.primary,
  divider300: colors.additional.royalBlue150,
  contentAreaShadow: shadows.dropShadow400,
  dialogOverlay: 'rgba(13, 13, 13, 0.70)',
};

const spacing = 6;
const spacing2 = 8;

export const DRDPLight = {
  spacing,
  spacing2,
  fonts: [
    {
      fontFamily: 'NotoSans-Light',
      fontStyle: 'normal',
      fontWeight: 300,
      fontName: 'NotoSans-Light.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Light',
      fontStyle: 'italic',
      fontWeight: 300,
      fontName: 'NotoSans-LightItalic.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Regular',
      fontStyle: 'normal',
      fontWeight: 400,
      fontName: 'NotoSans-Regular.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Regular',
      fontStyle: 'italic',
      fontWeight: 400,
      fontName: 'NotoSans-Italic.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Medium',
      fontStyle: 'normal',
      fontWeight: 500,
      fontName: 'NotoSans-Medium.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Medium',
      fontStyle: 'italic',
      fontWeight: 500,
      fontName: 'NotoSans-MediumItalic.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Bold',
      fontStyle: 'normal',
      fontWeight: 700,
      fontName: 'NotoSans-Bold.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-Bold',
      fontStyle: 'italic',
      fontWeight: 700,
      fontName: 'NotoSans-BoldItalic.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-ExtraBold',
      fontStyle: 'normal',
      fontWeight: 800,
      fontName: 'NotoSans-ExtraBold.woff2',
      fontFormat: 'woff2',
    },
    {
      fontFamily: 'NotoSans-ExtraBold',
      fontStyle: 'italic',
      fontWeight: 800,
      fontName: 'NotoSans-ExtraBoldItalic.woff2',
      fontFormat: 'woff2',
    },
  ],
  typography: {
    fontFamily: 'NotoSans-Regular',
    // Headings — Web ≥1024px tokens
    h1: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '36px',
      lineHeight: '44px',
    },
    h2: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '24px',
      lineHeight: '32px',
    },
    h3: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '22px',
      lineHeight: '28px',
    },
    h4: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '18px',
      lineHeight: '24px',
    },
    h5: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '18px',
      lineHeight: '24px',
    },
    h6: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '24px',
    },
    // Body text — Web ≥1024px tokens
    textExtraBig: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '24px',
      lineHeight: '32px',
    },
    textBig: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '18px',
      lineHeight: '24px',
    },
    textBigCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '18px',
      lineHeight: '22px',
    },
    textRegular: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '22px',
    },
    textRegularCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '20px',
    },
    textSmall: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '20px',
    },
    textSmallCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '18px',
    },
    textTiny: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '18px',
    },
    textTinyCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '12px',
    },
    // Accent text — mapped to nearest Web token weights
    accentXL: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '20px',
      lineHeight: '30px',
    },
    accentXLBold: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '20px',
      lineHeight: '30px',
      fontWeight: 600,
    },
    accentBig: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '18px',
      lineHeight: '24px',
    },
    accentBigMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '18px',
      lineHeight: '24px',
    },
    accentBigCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '18px',
      lineHeight: '22px',
    },
    accentMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '16px',
      lineHeight: '22px',
    },
    accentMediumCompact: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '16px',
      lineHeight: '20px',
    },
    accentRegular: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '16px',
      lineHeight: '22px',
    },
    accentRegularCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '16px',
      lineHeight: '20px',
    },
    accentSmall: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '20px',
    },
    accentSmallCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '18px',
    },
    accentTiny: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '12px',
      lineHeight: '18px',
    },
    accentTinyCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '12px',
      lineHeight: '12px',
    },
    // Links — Web ≥1024px tokens
    buttonBig: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '3px',
      textTransform: 'uppercase',
    },
    buttonMedium: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '14px',
      lineHeight: '24px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
    buttonSmall: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '12px',
      lineHeight: '20px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
    linkBig: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '18px',
      lineHeight: '24px',
      letterSpacing: '0px',
      textTransform: 'none',
    },
    linkRegular: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '20px',
      textDecoration: 'underline',
    },
    linkMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '16px',
      lineHeight: '20px',
      textDecoration: 'underline',
    },
    linkSmall: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '20px',
      textDecoration: 'underline',
    },
    linkRegularCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '18px',
    },
    linkSmallCompact: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '18px',
    },
    linkTiny: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '18px',
      textDecoration: 'underline',
    },
    h1Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '80px',
      lineHeight: '96px',
    },
    h1LandingMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '80px',
      lineHeight: '96px',
    },
    h2Landing: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '56px',
      lineHeight: '68px',
    },
    h3Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '48px',
      lineHeight: '60px',
    },
    h4Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '36px',
      lineHeight: '44px',
    },
    h5Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '30px',
      lineHeight: '36px',
    },
    // Mobile headings — Mobile ≥320px tokens
    mobileH1: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '28px',
      lineHeight: '36px',
    },
    mobileH2: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '22px',
      lineHeight: '28px',
    },
    mobileH3: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '18px',
      lineHeight: '24px',
    },
    mobileH4: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobileH5: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobileH6: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileH7: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '12px',
      lineHeight: '24px',
    },
    mobileH1Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '44px',
      lineHeight: '54px',
    },
    mobileH1LandingMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '44px',
      lineHeight: '54px',
    },
    mobileH2Landing: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '44px',
      lineHeight: '54px',
    },
    mobileH3Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '28px',
      lineHeight: '34px',
    },
    mobileH4Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '24px',
      lineHeight: '28px',
    },
    mobileH5Landing: {
      fontFamily: 'NotoSans-Light',
      fontSize: '18px',
      lineHeight: '24px',
    },
    // Mobile body text — Mobile ≥320px tokens
    mobiletextExtraBig: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '22px',
      lineHeight: '28px',
    },
    mobiletextBig: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobiletextBigCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobiletextRegular: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '22px',
    },
    mobiletextRegularCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobiletextSmall: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobiletextSmallCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '18px',
    },
    mobiletextTiny: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '18px',
    },
    mobiletextTinyCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '12px',
    },
    // Links — Mobile ≥320px tokens
    mobileLinkBig: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0px',
      textTransform: 'none',
    },
    mobileLinkRegular: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '20px',
      textDecoration: 'underline',
    },
    mobileLinkMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '20px',
      textDecoration: 'underline',
    },
    mobileLinkSmall: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '18px',
      textDecoration: 'underline',
    },
    mobileLinkRegularCompact: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '14px',
      lineHeight: '18px',
    },
    mobileLinkSmallCompact: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '18px',
    },
    mobileLinkTiny: {
      fontFamily: 'NotoSans-Regular',
      fontSize: '12px',
      lineHeight: '18px',
      textDecoration: 'underline',
    },
    mobileAccentBig: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobileAccentBigMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobileAccentBigCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '16px',
      lineHeight: '20px',
    },
    mobileAccentMedium: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileAccentMediumCompact: {
      fontFamily: 'NotoSans-Medium',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileAccentRegular: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileAccentRegularCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileAccentSmall: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '20px',
    },
    mobileAccentSmallCompact: {
      fontFamily: 'NotoSans-Bold',
      fontSize: '14px',
      lineHeight: '18px',
    },
    mobileButtonBig: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '3px',
    },
    mobileButtonMedium: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '14px',
      lineHeight: '24px',
      letterSpacing: '2px',
    },
    mobileButtonSmall: {
      fontFamily: 'NotoSans-ExtraBold',
      fontSize: '12px',
      lineHeight: '20px',
      letterSpacing: '2px',
    },
  },
  borders,
  shadow: shadows,
  flags: {
    boxStyle: 'full',
    showIcons: true,
  },
  colors: {
    layout,
    text: colors.text,
    base: colors.base,
    gradients: colors.gradients,
    icon: colors.icon,
    additional: colors.additional,
    navigation: {
      navLink: {
        corner: borders.radiusZero,
        enabled: {
          name: colors.text.primary,
          icon: colors.icon.primary,
        },
        selected: {
          fill: colorNotUsed,
          name: colors.text.accent,
          icon: colors.icon.accent,
          stroke: colorNotUsed,
        },
        hovered: {
          fill: colorNotUsed,
          name: colors.text.accent,
          icon: colors.icon.accent,
          stroke: colorNotUsed,
        },
        disabled: {
          fill: colorNotUsed,
          name: colors.text.subtle,
          icon: colors.icon.subtle,
        },
      },
      textLink: {
        enabled: {
          text: colors.text.primary,
        },
        hovered: {
          text: colors.text.accent,
        },
        disabled: {
          text: colors.text.subtle,
        },
      },
      accountMenu: {
        divider: baseColors.jetGrey150,
        corner: 24,
        enabled: {
          text: colors.text.primary,
          icon: colors.icon.primary,
        },
        selected: {
          fill: colors.base.black,
          name: colors.text.reversedPrimary,
          icon: colors.icon.reversedPrimary,
          stroke: colorNotUsed,
        },
        hovered: {
          fill: colors.base.black,
          name: colors.text.reversedPrimary,
          icon: colors.icon.reversedPrimary,
          stroke: colorNotUsed,
        },
        focused: {
          fill: colors.base.black,
          name: colors.text.reversedPrimary,
          icon: colors.icon.reversedPrimary,
          stroke: colorNotUsed,
        },
        disabled: {
          fill: colorNotUsed,
          name: colors.text.subtle,
          icon: colors.icon.subtle,
        },
      },
      topBar: {
        title: colors.text.accent,
      },
      logoLink: {
        name: colors.text.accent,
        divider: baseColors.jetGrey150,
      },
      tab: {
        corner: borders.radiusZero,
        enabled: {
          name: colors.text.primary,
          icon: colors.icon.primary,
        },
        selected: {
          name: colors.text.accent,
          fill: additionalColors.royalBlue100,
          icon: colors.icon.accent,
        },
        hovered: {
          name: colors.text.accent,
          fill: additionalColors.royalBlue100,
          icon: colors.icon.accent,
        },
        disabled: {
          name: colors.text.subtle,
          fill: colorNotUsed,
          icon: colors.icon.subtle,
        },
      },
      publicHeaderLink: {
        enabled: {
          name: colors.text.primary,
        },
        pressed: {
          name: colors.text.accentBright,
        },
        selected: {
          fill: colorNotUsed,
          name: colors.text.accent,
        },
        hovered: {
          fill: colorNotUsed,
          name: colors.text.accent,
        },
      },
      publicMobileLink: {
        corner: borders.radius1,
        enabled: {
          fill: colors.additional.blue600,
          name: colors.additional.royalBlue700,
        },
        selected: {
          fill: colors.additional.blue600,
          name: colors.base.white,
        },
        hovered: {
          fill: colors.additional.royalBlue150,
          name: colors.additional.royalBlue700,
        },
      },
    },
    pageElements: {
      menuPanel: {
        enabled: {
          background: colors.base.grey100,
          counter: colors.text.accentBright,
          title: colors.text.accent,
          description: colors.text.primary,
        },
        hovered: {
          background: colors.base.grey300,
          counter: colors.text.accentBright,
          title: colors.text.accent,
          description: colors.text.primary,
          icon: colors.icon.accent,
        },
        disabled: {
          background: colors.base.grey100,
          counter: colors.text.subtle,
          title: colors.text.subtle,
          description: colors.text.subtle,
        },
      },
      tooltip: {
        fill: layout.backgroundPrimary,
        text: colors.text.primary,
        stroke: baseColors.jetGrey400,
      },
      dropdownMenu: {
        dropdownMenuShadow: shadows.dropShadow200,
      },
      dropdownMenuOption: {
        enabled: {
          name: colors.text.primary,
          description: colors.text.secondary,
        },
        hovered: {
          name: colors.text.primary,
          description: colors.text.secondary,
          background: colors.base.blueTransparent200,
        },
        selected: {
          name: colors.text.primary,
          description: colors.text.secondary,
          icon: colors.icon.primary,
        },
        disabled: {
          name: colors.text.subtle,
          description: colors.text.subtle,
        },
        enabledError: {
          name: colors.text.error,
          description: colors.text.secondary,
        },
        hoveredError: {
          name: colors.text.error,
          description: colors.text.secondary,
          background: colors.additional.red100,
        },
      },
      dropdownMenuSubsection: {
        name: colors.text.secondary,
      },
      table: {
        background: baseColors.jetGrey50,
        corner: borders.radius1,
        border: layout.divider300,
        headerDivider: layout.divider300,
        rowDivider: layout.divider300,
        rowSelected: baseColors.granite100,
        headerCell: {
          enabled: {
            name: colors.text.primary,
            icon: colors.icon.primary,
          },
          hovered: {
            fill: additionalColors.royalBlue100,
            name: colors.text.accent,
            icon: colors.icon.accent,
          },
          disabled: {
            name: colors.text.subtle,
            icon: colors.icon.subtle,
          },
        },
        cell: {
          name: colors.text.primary,
        },
        mobileCard: {
          border: layout.divider300,
          corner: borders.radius1,
        },
        toolbar: {
          border: layout.divider300,
          corner: borders.radius1,
        },
      },
      flyOutNotifications: {
        dropdownMenuShadow: colorNotUsed,
        corner: borders.radius2,
        title: colors.text.primary,
        description: colors.text.primary,
        backgroundInfo: colors.additional.purplyBlue100,
        backgroundSuccess: colors.additional.green100,
        backgroundWarning: colors.additional.yellow100,
        backgroundError: colors.additional.red100,
        backgroundService: '#f2f2f2',
        strokeInfo: colors.base.primary,
        strokeSuccess: colors.additional.green500,
        strokeWarning: colors.additional.yellow500,
        strokeError: colors.additional.red500,
        strokeService: colorNotUsed,
      },
      notificationCard: {
        title: colors.text.primary,
        description: colors.text.primary,
        dateTime: colors.text.secondary,
        background: baseColors.jetGrey50,
        stroke: colorNotUsed,
        corner: borders.radiusZero,
        rowsDistance: spacing * 1.5,
        fadingOverlay: colors.gradients.notificationCardOverlay,
      },
      indicator: {
        text: colors.text.reversedPrimary,
        fill: colors.additional.green500,
        corner: borders.radius2,
      },
      tag: {
        enabled: {
          fill: additionalColors.royalBlue100,
          text: colors.text.secondary,
          corner: borders.radius3,
          stroke: additionalColors.royalBlue150,
        },
        hovered: {
          fill: additionalColors.royalBlue100,
          text: colors.text.secondary,
          corner: borders.radius3,
          stroke: baseColors.jetGrey600,
        },
        pressed: {
          fill: additionalColors.royalBlue150,
          text: colors.text.primary,
          corner: borders.radius3,
          stroke: additionalColors.royalBlue500,
        },
        disabled: {
          fill: baseColors.granite100,
          text: colors.text.subtle,
          corner: borders.radius3,
          stroke: baseColors.jetGrey150,
        },
      },
      profileCard: {
        corner: borders.radius2,
        stroke: colorNotUsed,
        username: colors.text.accent,
        infoLabel: colors.text.secondary,
        infoText: colors.text.primary,
        infoDivider: colors.base.primary,
        background: baseColors.jetGrey50,
      },
      // AvailableService in mockups
      serviceCard: {
        corner: borders.radiusZero,
        rowsDistance: spacing * 1.5,
        borderStyle: 'border',
        enabled: {
          name: colors.text.primary,
          fill: colors.base.grey100,
          emblemBackground: colors.base.white,
          proceedIcon: colors.icon.primary,
          stroke: colorNotUsed,
        },
        hovered: {
          name: colors.text.primary,
          fill: colors.base.grey300,
          emblemBackground: colors.base.white,
          proceedIcon: colors.icon.primaryHovered,
          stroke: colors.additional.purple500,
        },
        disabled: {
          name: colors.text.subtle,
          fill: colors.base.grey100,
          emblemBackground: colors.base.white,
          proceedIcon: colors.icon.subtle,
          stroke: colorNotUsed,
        },
        pressed: {
          name: colors.text.primary,
          fill: colors.base.grey500,
          emblemBackground: colors.base.white,
          proceedIcon: colors.icon.primaryHovered,
        },
      },
      // VersionSelector in mockups
      versionMenu: {
        hovered: {
          stroke: baseColors.jetGrey150,
        },
        pressed: {
          stroke: colors.base.primary,
        },
      },
      coloredBox: {
        background: colors.additional.blue50,
        stroke: colorNotUsed,
      },
      accountType: {
        corner: borders.radiusZero,
        enabled: {
          name: colors.text.accentBright,
          fill: colors.base.grey100,
          stroke: colorNotUsed,
        },
        hovered: {
          name: colors.text.accent,
          fill: colors.base.grey300,
          stroke: colorNotUsed,
        },
        selected: {
          name: colors.text.accent,
          fill: colors.base.grey300,
          stroke: colors.base.primary,
        },
        disabled: {
          name: colors.text.subtle,
          fill: colors.base.grey100,
          stroke: colorNotUsed,
        },
      },
      logo: {
        enabled: {
          fill: '#000000',
        },
      },
      loader: {
        rotationUnit: colors.additional.teal500,
        body: colors.base.black,
        overlay: colors.base.whiteTransparent800,
        descriptionText: colors.text.primary,
        descriptionBackground: colors.base.white,
        descriptionCorner: borders.radiusZero,
      },
      bottomSheet: {
        dragHandler: additionalColors.royalBlue150,
      },
      widgetRecallBlock: {
        background: colors.base.grey100,
        corner: borders.radiusZero,
      },
    },
    controls: {
      button: {
        primary: {
          enabled: {
            fill: colors.base.primary,
            name: colors.text.reversedPrimary,
            icon: colors.icon.reversedPrimary,
          },
          hovered: {
            fill: colors.base.black,
            name: colors.text.reversedPrimary,
            icon: colors.icon.reversedPrimary,
          },
          disabled: {
            fill: baseColors.jetGrey150,
            name: colors.text.subtle,
            icon: colors.icon.subtle,
          },
          pressed: {
            fill: '#202020',
            name: colors.text.reversedPrimary,
            icon: colors.icon.reversedPrimary,
          },
        },
        secondary: {
          enabled: {
            stroke: colors.base.primary,
            fill: colorNotUsed,
            name: colors.text.primary,
            icon: colors.icon.primary,
          },
          hovered: {
            fill: colors.base.black,
            stroke: colors.base.primary,
            name: colors.text.reversedPrimary,
            icon: colors.icon.reversedPrimary,
          },
          disabled: {
            stroke: baseColors.jetGrey400,
            name: colors.text.subtle,
            icon: colors.icon.subtle,
          },
          pressed: {
            fill: '#202020',
            stroke: colors.base.primary,
            name: colors.text.reversedPrimary,
            icon: colors.icon.reversedPrimary,
          },
          // Figma `border-gradient`: the secondary button has a gradient stroke
          style: 'gradient',
          gradient: colors.text.highlight,
        },
        tertiary: {
          enabled: {
            fill: additionalColors.royalBlue150,
            name: colors.text.accentBright,
            icon: colors.icon.accentBright,
          },
          hovered: {
            fill: colors.base.blueTransparent200,
            name: colors.text.accentBright,
            icon: colors.icon.accentBright,
          },
          disabled: {
            fill: baseColors.jetGrey100,
            name: colors.text.subtle,
            icon: colors.icon.subtle,
          },
          pressed: {
            fill: colors.base.blueTransparent400,
            name: colors.text.accent,
            icon: colors.icon.accent,
          },
        },
      },
      buttonText: {
        enabled: {
          text: colors.text.primary,
          name: colors.text.primary,
          icon: colors.icon.primary,
        },
        selected: {
          fill: colorNotUsed,
          name: '#2B3659',
          icon: '#2B3659',
          stroke: colorNotUsed,
        },
        hovered: {
          fill: colorNotUsed,
          name: colors.text.accent,
          icon: colors.icon.accent,
          stroke: colorNotUsed,
        },
        focused: {
          name: '#192B6D',
          fill: colorNotUsed,
          icon: '#103683',
        },
        pressed: {
          fill: colorNotUsed,
          name: colors.text.accentBright,
          icon: colors.icon.accentBright,
        },
        disabled: {
          fill: colorNotUsed,
          name: colors.text.subtle,
          icon: colors.icon.subtle,
        },
      },
      buttonIcon: {
        enabled: {
          fill: colors.icon.primary,
        },
        hovered: {
          fill: colors.icon.accentBright,
          hoverArea: colorNotUsed,
        },
        disabled: {
          fill: colors.icon.subtle,
        },
        pressed: {
          fill: colors.icon.accentBright,
          hoverArea: colorNotUsed,
        },
      },
      options: {
        enabled: {
          text: colors.text.primary,
          icon: baseColors.jetGrey400,
        },
        hovered: {
          text: colors.text.primary,
          icon: baseColors.jetGrey600,
          hoverArea: colors.base.blueTransparent200,
        },
        pressed: {
          text: colors.text.primary,
          icon: baseColors.jetGrey600,
          hoverArea: colors.base.blueTransparent400,
        },
        disabled: {
          text: colors.text.subtle,
          icon: baseColors.jetGrey150,
        },
        readOnly: {
          text: colors.text.primary,
          icon: baseColors.jetGrey150,
        },
        error: {
          text: colors.text.primary,
          icon: colors.icon.error,
        },
      },
      chips: {
        enabled: {
          text: colors.text.accentBright,
          fill: additionalColors.royalBlue100,
        },
        hovered: {
          text: colors.text.accent,
          fill: additionalColors.royalBlue150,
        },
        disabled: {
          text: colors.text.subtle,
          fill: baseColors.jetGrey100,
        },
        pressed: {
          text: colors.text.accent,
          fill: additionalColors.royalBlue200,
        },
      },
    },
    inputs: {
      label: {
        name: colors.text.primary,
        requiredMark: colors.text.error,
      },
      footNote: {
        text: colors.text.secondary,
        icon: colors.icon.secondary,
        background: colorNotUsed,
      },
      errorMessage: {
        text: colors.text.error,
        icon: colors.icon.error,
      },
      inputField: {
        corner: borders.radiusZero,
        textRegular: colors.text.primary,
        textPlaceholder: colors.text.secondary,
        textDisabled: colors.text.subtle,
        textError: colors.text.primary,
        enabled: {
          stroke: additionalColors.royalBlue150,
          prefixIcon: colors.icon.secondary,
          dropIcon: colors.icon.primary,
        },
        hovered: {
          stroke: baseColors.black,
          prefixIcon: colors.icon.secondary,
          dropIcon: colors.icon.primary,
        },
        focused: {
          stroke: additionalColors.royalBlue500,
          prefixIcon: colors.icon.secondary,
          dropIcon: colors.icon.primary,
        },
        disabled: {
          fill: baseColors.granite100,
          stroke: colorNotUsed,
          prefixIcon: colors.icon.subtle,
          dropIcon: colors.icon.subtle,
        },
        readOnly: {
          fill: baseColors.granite100,
          stroke: colorNotUsed,
          prefixIcon: colors.icon.secondary,
          dropIcon: colors.icon.subtle,
        },
        error: {
          stroke: colors.text.error,
          prefixIcon: colors.icon.secondary,
          dropIcon: colors.icon.primary,
        },
      },
      fileUpload: {
        progressIndicator: {
          fill: baseColors.jetGrey150,
          corner: borders.radius1,
        },
        dropArea: {
          enabled: {
            border: baseColors.jetGrey400,
          },
          hovered: {
            border: baseColors.jetGrey600,
          },
        },
      },
      dateTimePicker: {
        dayCell: {
          corner: borders.radius1,
          enabled: {
            text: colors.text.primary,
            todayStroke: colors.base.primary,
          },
          hovered: {
            text: colors.text.primary,
            todayStroke: colors.base.primary,
            fill: colors.base.blueTransparent200,
          },
          selected: {
            text: colors.text.reversedPrimary,
            fill: colors.base.primary,
          },
          disabled: {
            text: colors.text.subtle,
            todayStroke: colors.base.primary,
          },
        },
        amPmSwitch: {
          corner: borders.radius1,
          enabled: {
            text: colors.text.primary,
          },
          hovered: {
            text: colors.text.primary,
            fill: colors.base.blueTransparent200,
          },
          pressed: {
            text: colors.text.primary,
            fill: colors.base.blueTransparent400,
          },
          disabled: {
            text: colors.text.subtle,
          },
        },
      },
    },
  },
  sizes: {
    controls: {
      button: {
        // Figma `button`: the 2px stroke is part of every size, so primary and secondary are equally tall.
        // Paddings use spacing2 down to half steps; 14px (1.75 steps) is written in pixels.
        strokeWidth: 2,
        large: {
          padding: `14px ${spacing2 * 4}px`,
          outlinedPadding: `14px ${spacing2 * 4}px`,
          radius: borders.radius5,
        },
        medium: {
          padding: `${spacing2}px ${spacing2 * 2.5}px`,
          radius: borders.radius4,
        },
        small: {
          padding: `${spacing2 * 0.5}px ${spacing2 * 2}px`,
          radius: borders.radius4,
        },
      },
    },
  },
};
