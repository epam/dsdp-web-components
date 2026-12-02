/* eslint-disable no-param-reassign, import/no-extraneous-dependencies */
import camelCase from 'lodash/camelCase.js';
import set from 'lodash/set.js';

// ============================================================================
// CONFIGURATION
// ============================================================================

const DEFAULT_CONFIG = {
  sectionToThemeRoot: {
    'Base colors': 'colors.base',
    'Additional colors': 'colors.additional',
    'Text colors': 'colors.text',
    'Icon colors': 'colors.icon',
    Layout: 'layout',
    Borders: 'borders',
    Navigation: 'colors.navigation',
    Controls: 'colors.controls',
    Inputs: 'colors.inputs',
    'Page elements': 'colors.pageElements',
  },
  sectionToVarRoot: {
    'Base colors': 'baseColors',
    'Additional colors': 'additionalColors',
    'Text colors': 'colors.text',
    'Icon colors': 'colors.icon',
    Layout: 'layout',
    Borders: 'borders',
    Navigation: 'colors.navigation',
    Controls: 'colors.controls',
    Inputs: 'colors.inputs',
    'Page elements': 'colors.pageElements',
    'Color not used': 'colorNotUsed',
  },
  nameMappings: {
    Navigation: {
      Navlink: 'navLink',
      Topbar: 'topBar',
    },
    Inputs: {
      Footnote: 'footNote',
    },
    Controls: {
      ButtonPrimary: 'button.primary',
      ButtonSecondary: 'button.secondary',
      ButtonTertiary: 'button.tertiary',
    },
    'Page elements': {
      AvailableService: 'serviceCard',
    },
  },
  // Tokens that should be excluded from processing (no mapping exists)
  excludedTokens: {
    'Page elements': ['PageNumber', 'Banner', 'Dialog'],
    ModellingPortal: ['VersionCard', 'AccountMenu'],
  },
  // Special mappings for sections not in sectionToThemeRoot
  // Keys can be 2-part (section.component) or 3-part (section.component.state)
  specialMappings: {
    'ModellingPortal.VersionSelect': 'colors.pageElements.versionMenu',
  },
  nestedSections: ['Navigation', 'Inputs', 'Controls', 'Page elements', 'ModellingPortal'],
};

// ============================================================================
// FIGMA TOKENS PROCESSOR
// ============================================================================

/**
 * Processes Figma design tokens (JSON format) and transforms them into theme values.
 * Handles token parsing, flattening, and applying values to a theme object.
 *
 * @example
 * const processor = new FigmaTokensProcessor(tokensJson);
 * const flatTokens = processor.flattenSections();
 * const { theme, mappedPaths } = processor.applyToTheme(baseTheme);
 */
export default class FigmaTokensProcessor {
  /**
   * @param {Object} tokens - The parsed JSON tokens from Figma
   * @param {Object} config - Optional configuration overrides
   */
  constructor(tokens, config = {}) {
    this.tokens = tokens;
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  /**
   * Returns the section names that map to theme roots.
   * @returns {string[]}
   */
  getSectionNames() {
    return Object.keys(this.config.sectionToThemeRoot);
  }

  // ============================================================================
  // TOKEN PARSING
  // ============================================================================

  /**
   * Resolves a token value from the tokens structure, following references if needed.
   *
   * @param {string} keyPath - Dot-separated path to the token (e.g., 'Base colors.Primary')
   * @returns {Object|undefined} Token descriptor with kind ('raw' or 'ref')
   */
  resolveTokenValue(keyPath) {
    const parts = keyPath.split('.');
    const section = parts[0];
    const sectionObj = this.tokens[section];
    if (!sectionObj) return undefined;

    const current = parts.slice(1).reduce((acc, part) => {
      if (!acc || typeof acc !== 'object') return undefined;
      return acc[part];
    }, sectionObj);

    if (!current || typeof current !== 'object') return undefined;
    const tokenEntry = current;

    const val = tokenEntry.$value;
    if (typeof val === 'string') {
      const refMatch = val.match(/^\{(.+)}$/);
      if (refMatch) {
        const [refSection, ...refRest] = refMatch[1].split('.');
        return { kind: 'ref', refSection, refName: refRest.join('.') };
      }
      return { kind: 'raw', value: val };
    }
    if (typeof val === 'number') return { kind: 'raw', value: val };
    if (val && typeof val === 'object') {
      // Handle colors with alpha channel
      if (typeof val.hex === 'string' && Array.isArray(val.components)) {
        const alpha = val.alpha !== undefined ? val.alpha : 1;

        // If alpha is not 1, convert to rgba format
        if (alpha !== 1 && alpha !== 0) {
          const [r, g, b] = val.components;
          const r255 = Math.round(r * 255);
          const g255 = Math.round(g * 255);
          const b255 = Math.round(b * 255);
          return { kind: 'raw', value: `rgba(${r255}, ${g255}, ${b255}, ${alpha.toFixed(2)})` };
        }

        // For alpha === 1 or alpha === 0, return hex
        return { kind: 'raw', value: val.hex };
      }
      if (typeof val.hex === 'string') return { kind: 'raw', value: val.hex };
      if (Array.isArray(val.components)) return { kind: 'raw', value: val.components.join(',') };
    }
    return undefined;
  }

  /**
   * Recursively flattens nested token objects.
   * @private
   */
  _flattenNested(obj, basePath, flat) {
    Object.keys(obj).forEach((key) => {
      const value = obj[key];
      const currentPath = basePath ? `${basePath}.${key}` : key;
      if (value && typeof value === 'object' && value.$type) {
        const resolved = this.resolveTokenValue(currentPath);
        if (resolved !== undefined) flat[currentPath] = resolved;
      } else if (value && typeof value === 'object' && !value.$type) {
        this._flattenNested(value, currentPath, flat);
      }
    });
  }

  /**
   * Flattens token sections into a flat map of paths to resolved values.
   *
   * @param {string[]} sections - Section names to process (defaults to all configured sections)
   * @returns {Object} Flat map of token paths to descriptors
   */
  flattenSections(sections = this.getSectionNames()) {
    const flat = {};

    // Add sections from special mappings
    const specialMappingSections = new Set();
    Object.keys(this.config.specialMappings || {}).forEach((keyPath) => {
      const section = keyPath.split('.')[0];
      specialMappingSections.add(section);
    });
    const allSections = [...new Set([...sections, ...specialMappingSections])];

    allSections.forEach((section) => {
      const entries = this.tokens[section];
      if (!entries) return;

      if (section === 'Layout') {
        // Only include color types for Layout
        Object.keys(entries).forEach((name) => {
          const tokenEntry = entries[name];
          if (tokenEntry.$type === 'color') {
            const keyPath = `${section}.${name}`;
            const resolved = this.resolveTokenValue(keyPath);
            if (resolved !== undefined) flat[keyPath] = resolved;
          }
        });
      } else if (this.config.nestedSections.includes(section)) {
        this._flattenNested(entries, section, flat);
      } else {
        Object.keys(entries).forEach((name) => {
          const keyPath = `${section}.${name}`;
          const resolved = this.resolveTokenValue(keyPath);
          if (resolved !== undefined) flat[keyPath] = resolved;
        });
      }
    });

    // Process special mappings
    Object.keys(this.config.specialMappings || {}).forEach((keyPath) => {
      const resolved = this.resolveTokenValue(keyPath);
      if (resolved !== undefined) {
        flat[keyPath] = resolved;
      }
    });

    return flat;
  }

  // ============================================================================
  // THEME TRANSFORMATION
  // ============================================================================

  /**
   * Builds a theme path from a token key.
   * @private
   */
  _buildThemePath(section, keyParts) {
    // Check if this is part of a special mapping (e.g., ModellingPortal.VersionSelect)
    // Try 3-part key first (section.component.state), then 2-part (section.component)
    if (keyParts.length >= 3) {
      const componentPath3 = `${keyParts[0]}.${keyParts[1]}.${keyParts[2]}`;
      if (this.config.specialMappings?.[componentPath3]) {
        const mappedBase = this.config.specialMappings[componentPath3];
        const remainingParts = keyParts.slice(3).map((p) => camelCase(p));
        return remainingParts.length > 0 ? `${mappedBase}.${remainingParts.join('.')}` : mappedBase;
      }
    }
    if (keyParts.length >= 2) {
      const componentPath = `${keyParts[0]}.${keyParts[1]}`;
      if (this.config.specialMappings?.[componentPath]) {
        // Return the mapped path + remaining parts
        const mappedBase = this.config.specialMappings[componentPath];
        const remainingParts = keyParts.slice(2).map((p) => camelCase(p));
        return remainingParts.length > 0 ? `${mappedBase}.${remainingParts.join('.')}` : mappedBase;
      }
    }

    const root = this.config.sectionToThemeRoot[section] || camelCase(section);
    const nameMappings = this.config.nameMappings[section] || {};

    if (this.config.nestedSections.includes(section)) {
      const restParts = keyParts.slice(1);
      const componentName = restParts[0];

      // Check if this token is explicitly excluded
      const excludedList = this.config.excludedTokens?.[section] || [];
      if (excludedList.includes(componentName)) {
        return null;
      }

      // Use explicit mapping or fall back to camelCase
      const mappedComponent = nameMappings[componentName] || camelCase(componentName);
      const remainingParts = restParts.slice(1).map((p) => camelCase(p));
      return `${root}.${mappedComponent}${remainingParts.length > 0 ? `.${remainingParts.join('.')}` : ''}`;
    }

    const name = keyParts.slice(1).join('.');
    return `${root}.${camelCase(name)}`;
  }

  /**
   * Builds the value to set in the theme from a token descriptor.
   * @private
   */
  _buildValue(descriptor) {
    if (descriptor.kind === 'ref') {
      const refRoot = this.config.sectionToVarRoot[descriptor.refSection];
      if (!refRoot) return undefined;
      const refName = descriptor.refName?.trim();
      return { __expr: refName ? `${refRoot}.${camelCase(refName)}` : refRoot };
    }
    return descriptor.value;
  }

  /**
   * Applies flattened token values to a theme object.
   *
   * @param {Object} theme - The base theme object (will be mutated)
   * @param {Object} tokenMap - Optional pre-flattened token map
   * @returns {Object} { theme, mappedPaths, unmappedTokens }
   */
  applyToTheme(theme, tokenMap = null) {
    const tokens = tokenMap || this.flattenSections();
    const mappedPaths = new Set();
    const unmappedTokens = [];

    Object.entries(tokens).forEach(([tokenKey, descriptor]) => {
      const keyParts = tokenKey.split('.');
      const section = keyParts[0];

      // Check if this section has a theme root mapping or is part of a special mapping
      const hasSpecialMapping = Object.keys(this.config.specialMappings || {}).some((key) => {
        const parentPath = key.split('.').slice(0, -1).join('.');
        return key.startsWith(tokenKey) || (parentPath && tokenKey.startsWith(parentPath));
      });
      if (!this.config.sectionToThemeRoot[section] && !hasSpecialMapping) return;

      const themePath = this._buildThemePath(section, keyParts);

      // If no mapping exists for this token, log it and skip
      if (themePath === null) {
        unmappedTokens.push(tokenKey);
        return;
      }

      const valueToSet = this._buildValue(descriptor);

      if (valueToSet !== undefined) {
        mappedPaths.add(themePath);
        set(theme, themePath.split('.'), valueToSet);
      }
    });

    return { theme, mappedPaths, unmappedTokens };
  }
}
