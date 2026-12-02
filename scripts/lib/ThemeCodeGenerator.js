// ============================================================================
// THEME CODE GENERATOR
// ============================================================================

/**
 * Generates TypeScript code from a processed theme object.
 * Handles formatting, deprecation marking, and source file updates.
 *
 * @example
 * const generator = new ThemeCodeGenerator();
 * const { source, deprecatedPaths } = generator.updateSourceFile(originalSource, theme, mappedPaths);
 */
export default class ThemeCodeGenerator {
  /**
   * Formats a value for TypeScript code output.
   */
  formatValue(value) {
    if (value && typeof value === 'object' && value.__expr) return value.__expr;
    return typeof value === 'string' ? `'${value.replace(/'/g, "\\'")}'` : value;
  }

  /**
   * Checks if a value is an expression object (reference).
   */
  isExpressionObject(val) {
    return val && typeof val === 'object' && !Array.isArray(val)
      && Object.keys(val).length === 1 && val.__expr;
  }

  /**
   * Determines if a property should be marked as deprecated.
   */
  shouldMarkAsDeprecated(isLeaf, tokenCoverage, currentPath, isExpr, key) {
    return isLeaf
      && tokenCoverage
      && !tokenCoverage.has(currentPath)
      && currentPath.startsWith('colors.')
      && !isExpr
      && key !== '__expr';
  }

  /**
   * Recursively formats an object as TypeScript code.
   */
  formatObject(obj, baseIndent = 2, pathPrefix = '', tokenCoverage = undefined, deprecatedPaths = undefined) {
    const indent = (lvl) => ' '.repeat(lvl);
    const lines = ['{'];

    Object.entries(obj).forEach(([key, val]) => {
      const isExpr = this.isExpressionObject(val);
      const isLeaf = isExpr || !(val && typeof val === 'object' && !Array.isArray(val));
      const currentPath = pathPrefix ? `${pathPrefix}.${key}` : key;
      const isDeprecated = this.shouldMarkAsDeprecated(isLeaf, tokenCoverage, currentPath, isExpr, key);

      if (isDeprecated && deprecatedPaths) {
        deprecatedPaths.add(currentPath);
      }

      if (val && typeof val === 'object' && !Array.isArray(val) && !isExpr) {
        const formattedObject = this.formatObject(val, baseIndent + 2, currentPath, tokenCoverage, deprecatedPaths);
        lines.push(`${indent(baseIndent)}${key}: ${formattedObject},`);
      } else {
        if (isDeprecated) lines.push(`${indent(baseIndent)}/** @deprecated Missing from tokens. */`);
        lines.push(`${indent(baseIndent)}${key}: ${this.formatValue(val)},`);
      }
    });

    lines.push(`${' '.repeat(baseIndent - 2)}}`);
    return lines.join('\n');
  }

  /**
   * Formats object body without outer braces.
   */
  formatObjectBody(obj, baseIndent, pathPrefix, tokenCoverage, deprecatedPaths) {
    // Handle arrays specially
    if (Array.isArray(obj)) {
      return obj.map((item) => {
        if (item && typeof item === 'object') {
          const formattedItem = this.formatObject(item, baseIndent + 4, pathPrefix, tokenCoverage, deprecatedPaths);
          return `${' '.repeat(baseIndent + 2)}${formattedItem},`;
        }
        return `${' '.repeat(baseIndent + 2)}${this.formatValue(item)},`;
      }).join('\n');
    }

    // Handle objects
    const full = this.formatObject(obj, baseIndent, pathPrefix, tokenCoverage, deprecatedPaths);
    const lines = full.split('\n');
    if (lines.length <= 2) return '';
    return lines.slice(1, -1).join('\n');
  }

  /**
   * Replaces content between two markers in source code.
   */
  replaceSection(src, markerStart, markerEnd, replacement) {
    const startIdx = src.indexOf(markerStart);
    if (startIdx === -1) return src;
    const fromIdx = startIdx + markerStart.length;
    const endIdx = src.indexOf(markerEnd, fromIdx);
    if (endIdx === -1) return src;
    return src.slice(0, fromIdx) + replacement + src.slice(endIdx);
  }

  /**
   * Reorders additionalColors to appear before baseColors.
   */
  reorderBaseAndAdditional(src) {
    const baseMatch = src.match(/const baseColors = \{[\s\S]*?\};/);
    const addMatch = src.match(/const additionalColors = \{[\s\S]*?\};/);
    if (!baseMatch || !addMatch) return src;
    if (addMatch.index < baseMatch.index) return src;
    const before = src.slice(0, baseMatch.index);
    const between = src.slice(baseMatch.index + baseMatch[0].length, addMatch.index);
    const after = src.slice(addMatch.index + addMatch[0].length);
    return `${before}${addMatch[0]}\n\n${between}${baseMatch[0]}${after}`;
  }

  /**
   * Updates the theme source file with new values.
   *
   * @param {string} source - Original TypeScript source code
   * @param {Object} updatedTheme - Theme object with token values applied
   * @param {Set} tokenCoverage - Set of theme paths covered by tokens
   * @param {Array|null} fonts - Optional generated fonts array from text styles
   * @returns {Object} { source, deprecatedPaths }
   */
  updateSourceFile(source, updatedTheme, tokenCoverage, fonts = null) {
    const deprecatedPaths = new Set();

    const sections = [
      {
        obj: updatedTheme.colors.base,
        indent: 2,
        path: 'colors.base',
        start: 'const baseColors = {',
        end: '};',
      },
      {
        obj: updatedTheme.colors.additional,
        indent: 2,
        path: 'colors.additional',
        start: 'const additionalColors = {',
        end: '};',
      },
      {
        obj: updatedTheme.colors.text,
        indent: 4,
        path: 'colors.text',
        start: 'text: {',
        end: '},\n  // TODO:',
        suffix: '  ',
      },
      {
        obj: updatedTheme.colors.icon,
        indent: 4,
        path: 'colors.icon',
        start: 'icon: {',
        end: '\n  },\n};',
      },
      {
        obj: updatedTheme.borders,
        indent: 2,
        path: 'borders',
        start: 'const borders = {',
        end: '};',
      },
      {
        obj: updatedTheme.layout,
        indent: 2,
        path: 'layout',
        start: 'const layout = {',
        end: '};',
      },
      {
        obj: updatedTheme.typography,
        indent: 4,
        path: 'typography',
        start: 'typography: {',
        end: '},\n  borders,',
      },
      {
        obj: updatedTheme.colors.navigation,
        indent: 6,
        path: 'colors.navigation',
        start: 'navigation: {',
        end: '},\n    pageElements:',
        suffix: '    ',
      },
      {
        obj: updatedTheme.colors.pageElements,
        indent: 6,
        path: 'colors.pageElements',
        start: 'pageElements: {',
        end: '},\n    controls:',
        suffix: '    ',
      },
      {
        obj: updatedTheme.colors.controls,
        indent: 6,
        path: 'colors.controls',
        start: 'controls: {',
        end: '},\n    inputs:',
        suffix: '    ',
      },
      {
        obj: updatedTheme.colors.inputs,
        indent: 6,
        path: 'colors.inputs',
        start: 'inputs: {',
        end: '},\n  },\n};',
        suffix: '    ',
      },
    ];

    let nextSrc = source;

    // Replace fonts array if provided
    if (fonts && fonts.length > 0) {
      const fontsContent = `\n${this.formatObjectBody(fonts, 2, 'fonts', tokenCoverage, deprecatedPaths)}\n  `;
      nextSrc = this.replaceSection(nextSrc, 'fonts: [', '],\n  typography:', fontsContent);
    }

    sections.forEach(({
      obj, indent, path, start, end, suffix = '',
    }) => {
      const content = `\n${this.formatObjectBody(obj, indent, path, tokenCoverage, deprecatedPaths)}\n${suffix}`;
      nextSrc = this.replaceSection(nextSrc, start, end, content);
    });

    return { source: this.reorderBaseAndAdditional(nextSrc), deprecatedPaths };
  }
}
