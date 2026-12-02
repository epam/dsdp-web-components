// ============================================================================
// CONFIGURATION
// ============================================================================

const DEFAULT_CONFIG = {
  // Mapping from Figma font weights to Source Sans 3 font families
  fontWeightToFamily: {
    Regular: 'SourceSans3-Regular',
    Medium: 'SourceSans3-Medium',
    SemiBold: 'SourceSans3-SemiBold',
    Bold: 'SourceSans3-Bold',
  },
  // Mapping from font families to font file metadata
  fontFiles: {
    'SourceSans3-Regular': { file: 'SourceSans3-Regular.ttf', weight: 400, style: 'normal' },
    'SourceSans3-Medium': { file: 'SourceSans3-Medium.ttf', weight: 500, style: 'normal' },
    'SourceSans3-SemiBold': { file: 'SourceSans3-SemiBold.ttf', weight: 600, style: 'normal' },
    'SourceSans3-Bold': { file: 'SourceSans3-Bold.ttf', weight: 700, style: 'normal' },
  },
  // Name mappings for specific style names to theme keys
  nameMappings: {
    // Headline platform
    Headline_H1: 'h1',
    Headline_H2: 'h2',
    Headline_H3: 'h3',
    Headline_H4: 'h4',
    Headline_H5: 'h5',
    Headline_H6: 'h6',
    // Body
    Body_regular_big: 'textBig',
    Body_regular_big_compact: 'textBigCompact',
    Body_regular: 'textRegular',
    Body_regular_compact: 'textRegularCompact',
    Body_regular_small: 'textSmall',
    Body_regular_small_compact: 'textSmallCompact',
    // Link
    Link_regular: 'linkRegular',
    Link_regular_compact: 'linkRegularCompact',
    Link_regular_small: 'linkSmall',
    Link_regular_small_compact: 'linkSmallCompact',
    // Accent - map semibold variants to theme names
    Accent_semibold_extra_big: 'accentXL',
    Accent_semibold_extra_big_compact: 'accentXLCompact',
    Accent_semibold_big: 'accentBig',
    Accent_semibold_big_compact: 'accentBigCompact',
    Accent_semibold: 'accentRegular',
    Accent_semibold_compact: 'accentRegularCompact',
    Accent_semibold_small: 'accentSmall',
    Accent_semibold_small_compact: 'accentSmallCompact',
    // Mobile
    'H1 mobile': 'mobileH1',
    'H2 mobile': 'mobileH2',
    'H3 mobile': 'mobileH3',
    'H4 mobile': 'mobileH4',
    'H5 mobile': 'mobileH5',
    'H6 mobile': 'mobileH6',
  },
  // Styles to exclude from processing
  excludedStyles: [
    // Headline landing - not used in current theme
    'Headline_landing_H1',
    'Headline_landing_H2',
    // Medium/Bold variants of Accent - keeping only SemiBold
    'Accent_medium_extra_big',
    'Accent_medium_extra_big_compact',
    'Accent_bold_extra_big',
    'Accent_bold_extra_big_compact',
    'Accent_medium_big',
    'Accent_medium_big_compact',
    'Accent_bold_big',
    'Accent_bold_big_compact',
    'Accent_medium',
    'Accent_medium_compact',
    'Accent_bold',
    'Accent_bold_compact',
    'Accent_medium_small',
    'Accent_medium_small_compact',
    'Accent_bold_small',
    'Accent_bold_small_compact',
    // Link variants - keeping only regular
    'Link_medium',
    'Link_medium_compact',
    'Link_medium_small',
    'Link_medium_small_compact',
  ],
};

// ============================================================================
// FIGMA TEXT STYLES PROCESSOR
// ============================================================================

/**
 * Processes Figma text/typography styles (JSON format) and transforms them into theme typography values.
 * Handles style parsing, name mapping, and applying values to a theme object.
 *
 * @example
 * const processor = new FigmaTextStylesProcessor(stylesJson);
 * const { typography, unmappedStyles } = processor.applyToTheme(baseTheme);
 */
export default class FigmaTextStylesProcessor {
  /**
   * @param {Object} styles - The parsed JSON styles from Figma
   * @param {Object} config - Optional configuration overrides
   */
  constructor(styles, config = {}) {
    this.styles = styles;
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  /**
   * Extracts the style name from the full Figma path.
   * @private
   * @param {string} fullPath - Full path like
   * "[Original] MyGov Business/[Original] Body/[Original] Body_regular"
   * @returns {string} Just the style name like "Body_regular"
   */
  _extractStyleName(fullPath) {
    const parts = fullPath.split('/');
    const lastPart = parts[parts.length - 1];
    // Remove [Original] prefix if present
    return lastPart.replace(/^\[Original\]\s*/, '');
  }

  /**
   * Converts a Figma style value to theme typography format.
   * @private
   * @param {Object} value - Figma style value object
   * @returns {Object} Theme typography object
   */
  _convertToThemeFormat(value) {
    const fontFamily = this.config.fontWeightToFamily[value.fontWeight] || 'SourceSans3-Regular';
    const typography = {
      fontFamily,
      fontSize: `${value.fontSize}px`,
      lineHeight: `${value.lineHeight}px`,
    };

    // Add text decoration if not NONE
    if (value.textDecoration && value.textDecoration !== 'NONE') {
      typography.textDecoration = value.textDecoration.toLowerCase();
    }

    return typography;
  }

  /**
   * Processes all text styles and returns mapped and unmapped styles.
   *
   * @param {Object} targetTheme - The target theme to check for missing mappings
   * @returns {Object} { mappedStyles, unmappedStyles, missingTargetKeys, usedFontFamilies }
   */
  processStyles(targetTheme) {
    const mappedStyles = {};
    const unmappedStyles = [];
    const mappedTargetKeys = new Set();
    const usedFontFamilies = new Set();

    // Get variables from the first mode
    const variables = this.styles.modes?.[0]?.variables || [];

    variables.forEach((variable) => {
      if (variable.type !== 'typography') return;

      const styleName = this._extractStyleName(variable.name);

      // Check if excluded
      if (this.config.excludedStyles.includes(styleName)) {
        return;
      }

      // Try to find mapping
      const themeKey = this.config.nameMappings[styleName];

      if (themeKey) {
        const typography = this._convertToThemeFormat(variable.value);
        mappedStyles[themeKey] = typography;
        mappedTargetKeys.add(themeKey);
        usedFontFamilies.add(typography.fontFamily);
      } else {
        unmappedStyles.push(styleName);
      }
    });

    // Find target typography keys that don't have a source mapping
    const missingTargetKeys = [];
    if (targetTheme?.typography) {
      Object.keys(targetTheme.typography).forEach((key) => {
        if (!mappedTargetKeys.has(key)) {
          missingTargetKeys.push(key);
        }
      });
    }

    return {
      mappedStyles, unmappedStyles, missingTargetKeys, usedFontFamilies,
    };
  }

  /**
   * Applies processed text styles to a theme object's typography section.
   *
   * @param {Object} theme - The base theme object (typography will be replaced)
   * @returns {Object} { theme, unmappedStyles, missingTargetKeys, fonts }
   */
  applyToTheme(theme) {
    const {
      mappedStyles, unmappedStyles, missingTargetKeys, usedFontFamilies,
    } = this.processStyles(theme);

    // Generate fonts array based on used font families
    const fonts = Array.from(usedFontFamilies)
      .sort()
      .map((fontFamily) => {
        const fontMeta = this.config.fontFiles[fontFamily];
        if (!fontMeta) {
          console.warn(`⚠️  Font metadata not found for: ${fontFamily}`);
          return null;
        }
        return {
          fontFamily,
          fontStyle: fontMeta.style,
          fontWeight: fontMeta.weight,
          fontName: fontMeta.file,
          fontFormat: 'truetype',
        };
      })
      .filter(Boolean);

    // Clone theme and replace typography section
    const updatedTheme = structuredClone(theme);
    updatedTheme.typography = mappedStyles;

    return {
      theme: updatedTheme, unmappedStyles, missingTargetKeys, fonts,
    };
  }
}
