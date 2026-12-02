// Test theme file for E2E testing
const colorNotUsed = 'transparent';

const additionalColors = {
  green500: '#placeholder',
  red500: '#placeholder',
};

const baseColors = {
  blue100: '#placeholder',
  blue500: '#placeholder',
};

const borders = {
  primary: '#placeholder',
  secondary: '#placeholder',
};

const layout = {
  background: '#placeholder',
  surface: '#placeholder',
};

const colors = {
  base: baseColors,
  additional: additionalColors,
  text: {
    primary: '#placeholder',
    secondary: '#placeholder',
    notInTokens: '#should-be-deprecated',
  },
  // TODO:
  gradients: {
    primary: 'linear-gradient(90deg, #000000 0%, #ffffff 100%)',
  },
  icon: {
    default: '#placeholder',
    error: '#placeholder',
    notInTokens: '#should-be-deprecated',
  },
  navigation: {
    navLink: {
      default: {
        background: '#placeholder',
        text: '#placeholder',
        notInTokens: '#should-be-deprecated',
      },
      hover: {
        background: '#placeholder',
      },
    },
    topBar: {
      background: '#placeholder',
      notInTokens: '#should-be-deprecated',
    },
  },
  pageElements: {
    table: {
      header: {
        background: '#placeholder',
        text: '#placeholder',
        notInTokens: '#should-be-deprecated',
      },
    },
    serviceCard: {
      background: '#placeholder',
      border: '#placeholder',
      notInTokens: '#should-be-deprecated',
    },
  },
  controls: {
    button: {
      primary: {
        default: {
          background: '#placeholder',
          text: '#placeholder',
          notInTokens: '#should-be-deprecated',
        },
        hover: {
          background: '#placeholder',
        },
      },
    },
    switch: {
      enabled: {
        background: '#placeholder',
      },
    },
  },
  inputs: {
    inputField: {
      default: {
        background: '#placeholder',
        border: '#placeholder',
        notInTokens: '#should-be-deprecated',
      },
      error: {
        border: '#placeholder',
      },
    },
    label: {
      text: '#placeholder',
    },
  },
};


const TestTheme = {
  name: 'TestTheme',
  colors,
  spacing: {
    xs: '4px',
    sm: '8px',
  },
  fonts: [
    {
      fontFamily: 'Arial',
      fontStyle: 'normal',
      fontWeight: 400,
      fontName: 'Arial.ttf',
      fontFormat: 'truetype',
    },
  ],
  typography: {
    h1: {
      fontSize: '32px',
    },
  },
  shadows: {
    small: '0 2px 4px rgba(0,0,0,0.1)',
  },
  flags: {
    enableFeatureX: true,
  },
  borders,
  layout,
};

export { TestTheme };
