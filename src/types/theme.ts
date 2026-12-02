import { CSSProperties } from '@material-ui/core/styles/withStyles';

export interface ThemeColors {
  navigation: {
    navLink: {
      corner: number,
      enabled: {
        name: string,
        icon: string,
      },
      selected: {
        fill: string,
        name: string,
        icon: string,
        stroke: string,
      },
      hovered: {
        fill: string,
        name: string,
        icon: string,
        stroke: string,
      },
      disabled: {
        fill: string,
        name: string,
        icon: string,
      },
    },
    textLink: {
      enabled: {
        text: string,
      },
      hovered: {
        text: string,
      },
      disabled: {
        text: string,
      },
    },
    accountMenu: {
      divider: string,
      corner: number,
      enabled: {
        text: string,
        icon: string,
      },
      selected: {
        fill: string;
        name: string,
        icon: string,
        stroke: string,
      },
      hovered: {
        fill: string,
        name: string,
        icon: string,
        stroke: string,
      },
      focused: {
        fill: string,
        name: string,
        icon: string,
        stroke: string,
      },
      disabled: {
        fill: string,
        name: string,
        icon: string,
      },
    },
    topBar: {
      title: string,
    },
    logoLink: {
      name: string,
    },
    tab: {
      corner: number,
      enabled: {
        name: string,
      },
      selected: {
        name: string,
        fill: string,
      },
      hovered: {
        name: string
        fill: string,
      },
      disabled: {
        name: string,
        fill: string,
      },
    },
    publicHeaderLink: {
      enabled: {
        name: string,
      },
      pressed?: {
        name: string,
      },
      selected: {
        fill: string,
        name: string,
      },
      hovered: {
        fill: string,
        name: string,
      },
    },
    publicMobileLink: {
      corner: number,
      enabled: {
        fill: string,
        name: string,
      },
      selected: {
        fill: string,
        name: string,
      },
      hovered: {
        fill: string,
        name: string,
      },
    },
  }
  pageElements: {
    menuPanel: {
      enabled: {
        background: string,
        counter: string,
        title: string,
        description: string,
      },
      hovered: {
        background: string,
        counter: string,
        title: string,
        description: string,
        icon: string,
      },
      disabled: {
        background: string,
        counter: string,
        title: string,
        description: string,
      },
    },
    tag: {
      enabled: { fill: string, text: string, corner: number, stroke: string },
      hovered: { fill: string, text: string, corner: number, stroke: string },
      pressed: { fill: string, text: string, corner: number, stroke: string },
      disabled: { fill: string, text: string, corner: number, stroke: string },
    },
    tooltip: {
      fill: string,
      text: string,
      stroke: string,
    },
    dropdownMenu: {
      dropdownMenuShadow: string,
    },
    dropdownMenuOption: {
      enabled: {
        name: string,
        description: string,
      },
      hovered: {
        name: string,
        description: string,
        background: string,
      },
      selected: {
        name: string,
        description: string,
        icon: string,
      },
      disabled: {
        name: string,
        description: string,
      },
      enabledError: {
        name: string,
        description: string,
      },
      hoveredError: {
        name: string,
        description: string,
        background: string,
      },
    },
    dropdownMenuSubsection: {
      name: string,
    },
    table: {
      background: string,
      corner: number,
      border: string,
      headerDivider: string,
      rowDivider: string,
      rowSelected: string,
      headerCell: {
        enabled: {
          name: string,
          icon: string,
        },
        hovered: {
          fill: string,
          name: string,
          icon: string,
        },
        disabled: {
          name: string,
          icon: string,
        },
      },
      cell: {
        name: string,
      }
      mobileCard: {
        border: string,
        corner: number,
      },
      toolbar: {
        border: string,
        corner: number,
      }
    },
    flyOutNotifications: {
      dropdownMenuShadow: string,
      corner: number,
      title: string,
      description: string,
      backgroundInfo: string,
      backgroundSuccess: string,
      backgroundWarning: string,
      backgroundError: string,
      backgroundService: string,
      strokeInfo: string,
      strokeSuccess: string,
      strokeWarning: string,
      strokeError: string,
      strokeService: string,
    },
    notificationCard: {
      title: string,
      description: string,
      dateTime: string,
      background: string,
      stroke: string,
      corner: number,
      rowsDistance: number,
      fadingOverlay: string,
    },
    indicator: {
      text: string,
      fill: string,
      corner: number,
    },
    profileCard: {
      stroke: string,
      username: string,
      infoLabel: string,
      infoText: string,
      infoDivider: string,
      background: string,
    },
    serviceCard: {
      corner: number,
      rowsDistance: number,
      borderStyle?: 'border' | 'borderBottom',
      enabled: {
        name: string,
        fill: string,
        emblemBackground: string,
        proceedIcon: string,
        stroke: string,
      },
      hovered: {
        name: string,
        fill: string,
        emblemBackground: string,
        proceedIcon: string,
        stroke: string,
      },
      disabled: {
        name: string,
        fill: string,
        emblemBackground: string,
        proceedIcon: string,
        stroke: string,
      },
      pressed: {
        name: string,
        fill: string,
        emblemBackground: string,
        proceedIcon: string,
      },
    },
    versionMenu: {
      hovered: {
        stroke: string,
      },
      pressed: {
        stroke: string,
      },
    },
    coloredBox: {
      background: string,
      stroke: string,
    },
    accountType: {
      corner: number,
      enabled: {
        name: string,
        fill: string,
        stroke: string,
      },
      hovered: {
        name: string,
        fill: string,
        stroke: string,
      },
      selected: {
        name: string,
        fill: string,
        stroke: string,
      },
      disabled: {
        name: string,
        fill: string,
        stroke: string,
      },
    },
    logo: {
      enabled: {
        fill: string,
      },
    },
    loader: {
      rotationUnit: string,
      body: string,
      overlay: string,
      descriptionText: string,
      descriptionBackground: string,
      descriptionCorner: number,
    },
    bottomSheet: {
      dragHandler: string
    },
    widgetRecallBlock: {
      background: string,
      corner: number,
    },
  },
  controls: {
    button: {
      corner: string;
      primary: {
        enabled: {
          fill: string,
          name: string,
          icon: string,
        },
        hovered: {
          fill: string,
          name: string,
          icon: string,
        },
        disabled: {
          fill: string,
          name: string,
          icon: string,
        },
        pressed: {
          fill: string,
          name: string,
          icon: string,
        },
      },
      secondary: {
        enabled: {
          fill: string,
          stroke: string,
          name: string,
          icon: string,
        },
        hovered: {
          fill: string,
          stroke: string,
          name: string,
          icon: string,
        },
        disabled: {
          stroke: string,
          name: string,
          icon: string,
        },
        pressed: {
          fill: string,
          stroke: string,
          name: string,
          icon: string,
        },
        // Optional. `'gradient'` + `gradient` (a CSS gradient) draws the stroke of the secondary button as
        // a gradient instead of the solid `stroke` colours. Omitted = solid stroke, as before.
        style?: 'solid' | 'gradient',
        gradient?: string,
      },
      tertiary: {
        enabled: {
          fill: string,
          name: string,
          icon: string,
        },
        hovered: {
          fill: string,
          name: string,
          icon: string,
        },
        disabled: {
          fill: string,
          name: string,
          icon: string,
        },
        pressed: {
          fill: string,
          name: string,
          icon: string,
        },
      },
    },
    buttonText: {
      enabled: {
        name: string,
        icon: string,
      },
      hovered: {
        fill: string,
        name: string,
        icon: string,
      },
      disabled: {
        name: string,
        icon: string,
      },
      pressed: {
        name: string,
        icon: string,
        fill: string,
      },
    },
    options: {
      enabled: {
        text: string,
        icon: string,
      },
      hovered: {
        text: string,
        icon: string,
        hoverArea: string,
      },
      pressed: {
        text: string,
        icon: string,
        hoverArea: string,
      },
      disabled: {
        text: string,
        icon: string,
      },
      readOnly: {
        text: string,
        icon: string,
      },
      error: {
        text: string,
        icon: string,
      },
    },
    buttonIcon: {
      enabled: {
        fill: string,
      },
      hovered: {
        fill: string,
        hoverArea: string,
      },
      disabled: {
        fill: string,
      },
      pressed: {
        fill: string,
        hoverArea: string,
      },
    },
    chips: {
      enabled: {
        text: string,
        fill: string,
      },
      hovered: {
        text: string,
        fill: string,
      },
      disabled: {
        text: string,
        fill: string,
      },
      pressed: {
        text: string,
        fill: string,
      },
    },
  },
  inputs: {
    label: {
      name: string,
      requiredMark: string,
    },
    footNote: {
      text: string,
      icon: string,
      background: string,
    },
    errorMessage: {
      text: string,
      icon: string,
    },
    inputField: {
      corner: number,
      textRegular: string,
      textPlaceholder: string,
      textDisabled: string,
      textError: string,
      enabled: {
        stroke: string,
        prefixIcon: string,
        dropIcon: string,
      },
      hovered: {
        stroke: string,
        prefixIcon: string,
        dropIcon: string,
      },
      focused: {
        stroke: string,
        prefixIcon: string,
        dropIcon: string,
      },
      disabled: {
        fill: string,
        stroke: string,
        prefixIcon: string,
        dropIcon: string,
      },
      readOnly: {
        fill: string,
        stroke:string,
        prefixIcon: string,
        dropIcon: string,
      },
      error: {
        stroke: string,
        prefixIcon: string,
        dropIcon: string,
      },
    },
    fileUpload: {
      progressIndicator: {
        fill: string,
        corner: number,
      },
      dropArea: {
        enabled: {
          border: string,
        },
        hovered: {
          border: string,
        },
      },
    },
    dateTimePicker: {
      dayCell: {
        corner: number,
        enabled: {
          text: string,
          todayStroke: string,
        },
        hovered: {
          text: string,
          todayStroke: string,
          fill: string,
        },
        selected: {
          text: string,
          fill: string,
        },
        disabled: {
          text: string,
          todayStroke: string,
        },
      },
      amPmSwitch: {
        corner: number,
        enabled: {
          text: string,
        },
        hovered: {
          text: string,
          fill: string,
        },
        pressed: {
          text: string,
          fill: string,
        },
        disabled: {
          text: string,
        },
      },
    },
  },
  layout: {
    backgroundPrimary: string,
    backgroundSecondary: string,
    backgroundTertiary: string,
    backgroundOutside: string,
    divider700: string,
    divider500: string,
    divider300: string,
    contentAreaShadow: string,
    dialogOverlay: string,
  },
  text: {
    primary: string,
    secondary: string,
    subtle: string,
    accent: string,
    accentBright: string,
    error: string,
    reversedPrimary: string,
    reversedSecondary: string,
    highlight: string,
  },
  base: {
    white: string,
    whiteTransparent800: string,
    blueTransparent300: string,
    blueTransparent400: string,
    black: string,
    primary: string,
    grey100: string,
    grey300: string,
    grey500: string,
    grey600: string,
    jetGrey50: string,
    jetGrey100: string,
    jetGrey150: string,
    jetGrey200: string,
    jetGrey300: string,
    jetGrey400: string,
    jetGrey600: string,
    granite100: string,
    granite200: string,
  },
  icon: {
    primary: string,
    secondary: string,
    subtle: string,
    primaryHovered: string,
    hoverArea: string,
    accent: string,
    accentBright: string,
    error: string,
    reversedPrimary: string,
    reversedSecondary: string,
    highlight?: string,
  },
  additional: {
    red100: string,
    red500: string,
    teal500: string,
    orange100: string,
    orange500: string,
    yellow100: string,
    yellow300: string,
    yellow500: string,
    green100: string,
    green500: string,
    green600: string,
    royalBlue50: string,
    royalBlue100: string,
    royalBlue150: string,
    royalBlue200: string,
    royalBlue300: string,
    royalBlue400: string,
    royalBlue500: string,
    royalBlue600: string,
    royalBlue700: string,
    royalBlue800: string,
    royalBlue900: string,
    blue50: string,
    blue100: string,
    blue150: string,
    blue200: string,
    blue300: string,
    blue400: string,
    blue500: string,
    blue600: string,
    purple100: string,
    purple500: string,
    purplyBlue100: string,
    purplyBlue500: string,
  },
  gradients: {
    primary: string,
    secondary: string,
    backgroundCabinet:string,
    notificationCardOverlay:string,
    borderAccent?: string,
    borderHighlight?: string,
  }
}

export interface ThemeBorders {
  radius5: number,
  radius4: number,
  radius3: number,
  radius2: number,
  radius1: number,
  radiusHalfBlock: number,
  radiusZero: number,
}

export interface ThemeShadow {
  dropShadow200: string,
  dropShadow300: string,
  dropShadow400: string,
}

export interface ThemeTypography {
  fontFamily: string,
  h1: CSSProperties,
  h2: CSSProperties,
  h3: CSSProperties,
  h4: CSSProperties,
  h5: CSSProperties,
  h6: CSSProperties,
  h7: CSSProperties,
  h1Landing: CSSProperties,
  h1LandingMedium?: CSSProperties,
  h2Landing: CSSProperties,
  h3Landing: CSSProperties,
  h4Landing: CSSProperties,
  h5Landing?: CSSProperties,
  mobileH1: CSSProperties,
  mobileH2: CSSProperties,
  mobileH3: CSSProperties,
  mobileH4: CSSProperties,
  mobileH5: CSSProperties,
  mobileH6: CSSProperties,
  mobileH7: CSSProperties,
  mobileH1Landing?: CSSProperties,
  mobileH1LandingMedium?: CSSProperties,
  mobileH2Landing: CSSProperties,
  mobileH3Landing?: CSSProperties,
  mobileH4Landing?: CSSProperties,
  mobileH5Landing?: CSSProperties,
  textExtraBig?: CSSProperties,
  textBig: CSSProperties,
  textBigCompact: CSSProperties,
  textRegular: CSSProperties,
  textRegularCompact: CSSProperties,
  textSmall: CSSProperties,
  textSmallCompact: CSSProperties,
  textTiny: CSSProperties,
  textTinyCompact: CSSProperties,
  accentXL: CSSProperties,
  accentXLBold: CSSProperties,
  accentBig: CSSProperties,
  accentBigMedium: CSSProperties,
  accentBigCompact: CSSProperties,
  accentMedium: CSSProperties,
  accentMediumCompact?: CSSProperties,
  accentRegular: CSSProperties,
  accentRegularCompact: CSSProperties,
  accentSmall: CSSProperties,
  accentSmallCompact: CSSProperties,
  buttonBig?: CSSProperties,
  buttonMedium?: CSSProperties,
  buttonSmall?: CSSProperties,
  accentTiny: CSSProperties,
  accentTinyCompact: CSSProperties,
  mobiletextExtraBig?: CSSProperties,
  mobiletextBig?: CSSProperties,
  mobiletextBigCompact?: CSSProperties,
  mobiletextRegular?: CSSProperties,
  mobiletextRegularCompact?: CSSProperties,
  mobiletextSmall?: CSSProperties,
  mobiletextSmallCompact?: CSSProperties,
  mobiletextTiny?: CSSProperties,
  mobiletextTinyCompact?: CSSProperties,
  linkBig?: CSSProperties,
  linkRegular: CSSProperties,
  linkMedium: CSSProperties,
  linkSmall: CSSProperties,
  linkRegularCompact?: CSSProperties,
  linkSmallCompact?: CSSProperties,
  linkTiny: CSSProperties,
  mobileLinkBig?: CSSProperties,
  mobileLinkRegular?: CSSProperties,
  mobileLinkMedium?: CSSProperties,
  mobileLinkSmall?: CSSProperties,
  mobileLinkRegularCompact?: CSSProperties,
  mobileLinkSmallCompact?: CSSProperties,
  mobileLinkTiny?: CSSProperties,
  mobileAccentBig?: CSSProperties,
  mobileAccentBigMedium?: CSSProperties,
  mobileAccentBigCompact?: CSSProperties,
  mobileAccentMedium?: CSSProperties,
  mobileAccentMediumCompact?: CSSProperties,
  mobileAccentRegular?: CSSProperties,
  mobileAccentRegularCompact?: CSSProperties,
  mobileAccentSmall?: CSSProperties,
  mobileAccentSmallCompact?: CSSProperties,
  mobileButtonBig?: CSSProperties,
  mobileButtonMedium?: CSSProperties,
  mobileButtonSmall?: CSSProperties,
}

export interface ThemeFlags {
  boxStyle: 'full' | 'stroke',
  specific?: string,
  showIcons: boolean,
}

export interface ThemeSizes {
  controls: {
    button: {
      // Optional. Stroke footprint (px) of contained (primary) buttons, so they get the same size as the outlined
      // ones; omitted = no border, as before.
      strokeWidth?: number,
      large: {
        padding: string,
        // Optional. Label padding of the outlined (secondary) large button; omitted = derived from spacing as before.
        outlinedPadding?: string,
        // Optional. Overrides `colors.controls.button.corner` for this size.
        radius?: number,
      },
      medium: {
        padding: string,
        radius?: number,
      },
      small: {
        padding: string,
        radius?: number,
      }
    }
  }
}

export enum BREAKPOINTS {
  XS = 'xs',
  MOBILE = 'mobile',
  TABLET_S = 'tabletS',
  TABLET_L = 'tabletL',
  DESKTOP_S = 'desktopS',
  DESKTOP_L = 'desktopL',
  DESKTOP_MAX = 'desktopMax',
}
