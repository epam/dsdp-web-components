/* eslint-disable import/no-unresolved */
import fs from 'fs';
import path from 'path';
import { tsImport } from 'tsx/esm/api';

import FigmaTokensProcessor from './lib/figmaTokensProcessor.js';
import ThemeCodeGenerator from './lib/ThemeCodeGenerator.js';
import FigmaTextStylesProcessor from './lib/FigmaTextStylesProcessor.js';

// ============================================================================
// THEME FILE HANDLING
// ============================================================================

/**
 * Loads a TypeScript theme file into memory using tsx.
 * The theme file must export an object with the same name as the filename.
 *
 * @param {string} tsPath - Absolute path to the TypeScript theme file
 * @returns {Promise<Object>} Object with two properties:
 *   - exported: The theme object loaded from the file
 *   - source: The original TypeScript source code as a string
 * @throws {Error} If the theme object is not found in exports
 *
 * @example
 * await transpileAndLoadTheme('/path/to/MyGovLight.ts')
 * // Returns: {
 * //   exported: { colors: { base: {...}, ... }, fonts: {...}, ... },
 * //   source: 'export const MyGovLight = { ... }'
 * // }
 */
const transpileAndLoadTheme = async (tsPath) => {
  const tsCode = fs.readFileSync(tsPath, 'utf8');

  // Use tsImport to dynamically import TypeScript files
  const moduleExports = await tsImport(tsPath, import.meta.url);

  // Extract theme name from filename (e.g., MyGovLight.ts -> MyGovLight)
  const themeName = path.basename(tsPath, '.ts');

  // tsx may wrap exports in a default object, so check both locations
  const exported = moduleExports[themeName] || moduleExports.default?.[themeName];

  if (!exported) {
    throw new Error(`Theme object "${
      themeName
    }" not found in exports. Make sure the file exports: export { ${themeName} }`);
  }

  return { exported, source: tsCode };
};

/**
 * Finds the tokens JSON file in a theme folder.
 * Looks for any file ending with '.tokens.json'.
 *
 * @param {string} themeFolder - Absolute path to the theme folder
 * @returns {string|null} Absolute path to the tokens file, or null if not found
 *
 * @example
 * findTokensFile('/path/to/MyGovLight')
 * // Returns: '/path/to/MyGovLight/MyGovLight.tokens.json' or null
 */
const findTokensFile = (themeFolder) => {
  const files = fs.readdirSync(themeFolder);
  const tokensFile = files.find((file) => file.endsWith('.tokens.json'));
  if (!tokensFile) {
    return null;
  }
  return path.join(themeFolder, tokensFile);
};

/**
 * Finds the text styles JSON file in a theme folder.
 * Looks for any file ending with '.styles.json'.
 *
 * @param {string} themeFolder - Absolute path to the theme folder
 * @returns {string|null} Absolute path to the styles file, or null if not found
 *
 * @example
 * findStylesFile('/path/to/MyGovLight')
 * // Returns: '/path/to/MyGovLight/Text Styles export.styles.json' or null
 */
const findStylesFile = (themeFolder) => {
  const files = fs.readdirSync(themeFolder);
  const stylesFile = files.find((file) => file.endsWith('.styles.json'));
  if (!stylesFile) {
    return null;
  }
  return path.join(themeFolder, stylesFile);
};

/**
 * Gets all necessary file paths for theme generation.
 * Validates that the theme folder exists and contains the required base theme file.
 *
 * @param {string} themeFolderPath - Relative or absolute path to the theme folder
 * @returns {Object} Object with three properties:
 *   - tokensPath: Absolute path to the tokens JSON file
 *   - themeSrcPath: Absolute path to the base theme TypeScript file
 *   - themeOutPath: Absolute path where the generated theme will be written
 * @throws {Error} If folder doesn't exist or base theme file is missing (exits process)
 *
 * @example
 * getThemePaths('./src/styles/themes/MyGovLight')
 * // Returns: {
 * //   tokensPath: '/abs/path/MyGovLight/MyGovLight.tokens.json',
 * //   themeSrcPath: '/abs/path/MyGovLight/MyGovLight.ts',
 * //   themeOutPath: '/abs/path/MyGovLight/MyGovLight.generated.ts'
 * // }
 */
const getThemePaths = (themeFolderPath) => {
  const absolutePath = path.resolve(themeFolderPath);

  if (!fs.existsSync(absolutePath)) {
    console.error(`❌ Error: Theme folder does not exist: ${absolutePath}`);
    process.exit(1);
  }

  if (!fs.statSync(absolutePath).isDirectory()) {
    console.error(`❌ Error: Path is not a directory: ${absolutePath}`);
    process.exit(1);
  }

  const folderName = path.basename(absolutePath);
  const tokensPath = findTokensFile(absolutePath);
  const themeSrcPath = path.join(absolutePath, `${folderName}.ts`);
  const themeOutPath = path.join(absolutePath, `${folderName}.generated.ts`);

  if (!fs.existsSync(themeSrcPath)) {
    console.error(`❌ Error: Base theme file not found: ${themeSrcPath}`);
    console.error(`   Expected file name: ${folderName}.ts`);
    process.exit(1);
  }

  return { tokensPath, themeSrcPath, themeOutPath };
};

// ============================================================================
// MAIN ORCHESTRATOR
// ============================================================================

/**
 * Main entry point for the theme generator script.
 *
 * Workflow:
 * 1. Parses command line arguments (theme folder path and optional --format stdout)
 * 2. Reads tokens from JSON file and base theme from TypeScript file
 * 3. Flattens token sections into a flat map
 * 4. Applies token values to the base theme
 * 5. Updates the source code with new theme values
 * 6. Writes the generated theme to a .generated.ts file (or stdout if --format stdout)
 * 7. Reports deprecated properties not covered by tokens
 *
 * Usage:
 *   node generate-theme-from-tokens.js <theme-folder-path> [--format stdout]
 *
 * @example
 * node generate-theme-from-tokens.js ./src/styles/themes/MyGovLight
 * node generate-theme-from-tokens.js ./src/styles/themes/MyGovLight --format stdout
 */
async function main() {
  // Parse arguments
  const args = process.argv.slice(2);
  const formatIndex = args.indexOf('--format');
  const outputFormat = formatIndex !== -1 && args[formatIndex + 1] === 'stdout' ? 'stdout' : 'file';

  // Remove format args to get theme folder
  const themeFolderArg = args.filter((arg, i) => arg !== '--format' && (i === 0 || args[i - 1] !== '--format'))[0];

  if (!themeFolderArg) {
    console.error('❌ Error: Theme folder path is required');
    console.error('Usage: node generate-theme-from-tokens.js <theme-folder-path> [--format stdout]');
    console.error(
      'Example: node generate-theme-from-tokens.js ../packages/web-components/src/styles/themes/MyGovLight',
    );
    console.error('         node generate-theme-from-tokens.js ../path/to/theme --format stdout');
    process.exit(1);
  }

  const { tokensPath, themeSrcPath, themeOutPath } = getThemePaths(themeFolderArg);
  const stylesPath = findStylesFile(path.resolve(themeFolderArg));

  if (outputFormat === 'file') {
    console.log('Reading tokens and base theme...');
    console.log(`  Tokens: ${tokensPath || '(not found)'}`);
    console.log(`  Text Styles: ${stylesPath || '(not found)'}`);
    console.log(`  Base theme: ${themeSrcPath}`);
    console.log(`  Output: ${themeOutPath}`);
  }

  const { exported: baseTheme, source } = await transpileAndLoadTheme(themeSrcPath);

  let newSource;
  let deprecatedPaths = new Set();

  // Apply text styles if available
  // Deep clone the theme object using JSON serialize/deserialize
  let themeWithStyles = JSON.parse(JSON.stringify(baseTheme));
  let unmappedStyles = [];
  let missingTargetKeys = [];
  let generatedFonts = null;

  if (stylesPath) {
    const styles = JSON.parse(fs.readFileSync(stylesPath, 'utf8'));
    const stylesProcessor = new FigmaTextStylesProcessor(styles);
    const result = stylesProcessor.applyToTheme(themeWithStyles);
    themeWithStyles = result.theme;
    unmappedStyles = result.unmappedStyles;
    missingTargetKeys = result.missingTargetKeys;
    generatedFonts = result.fonts;

    if (unmappedStyles.length > 0 && outputFormat === 'file') {
      console.warn('\n⚠️  Text styles from Figma not mapped to theme (no target key found):');
      unmappedStyles.forEach((style) => console.warn(`    - ${style}`));
    }

    if (missingTargetKeys.length > 0 && outputFormat === 'file') {
      console.warn('\n⚠️  Target typography keys not found in Figma styles:');
      missingTargetKeys.forEach((key) => console.warn(`    - ${key}`));
    }
  } else if (outputFormat === 'file') {
    console.warn('\n⚠️  No text styles file found. Typography and fonts will not be updated.');
  }

  if (!tokensPath) {
    // No tokens file found - but we might have text styles
    if (outputFormat === 'file') {
      console.warn('\n⚠️  No tokens file found. Colors will not be updated.');
    }

    if (stylesPath && generatedFonts) {
      // We have text styles, so update typography and fonts sections
      const codeGenerator = new ThemeCodeGenerator();
      const mappedPaths = new Set(); // Empty since no tokens
      const result = codeGenerator.updateSourceFile(source, themeWithStyles, mappedPaths, generatedFonts);
      newSource = `// Auto-generated (no tokens found). Colors not updated.\n${result.source}`;
    } else {
      // Nothing to update, just copy the base theme
      newSource = `// Auto-generated (no tokens found). Colors not updated.\n${source}`;
    }
  } else {
    // Process tokens and apply to theme
    const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    const tokenProcessor = new FigmaTokensProcessor(tokens);
    const tokenValues = tokenProcessor.flattenSections();
    const {
      theme: updatedTheme,
      mappedPaths,
      unmappedTokens,
    } = tokenProcessor.applyToTheme(themeWithStyles, tokenValues);

    // Log unmapped tokens
    if (unmappedTokens.length > 0) {
      console.warn('\n⚠️  Tokens not mapped (will remain as-is in output):');
      unmappedTokens.forEach((token) => console.warn(`    - ${token}`));
    }

    // Generate updated source code
    const codeGenerator = new ThemeCodeGenerator();
    const result = codeGenerator.updateSourceFile(source, updatedTheme, mappedPaths, generatedFonts);
    deprecatedPaths = result.deprecatedPaths;
    newSource = `// Auto-generated from tokens. Do not edit manually.\n${result.source}`;
  }

  if (outputFormat === 'stdout') {
    // Output to stdout
    console.log(newSource);
    return; // Skip file writing and warnings
  }

  // Write to file
  fs.writeFileSync(themeOutPath, newSource, 'utf8');
  console.log(`\n✅ Generated theme written to ${themeOutPath}`);

  // Group deprecated paths by section
  if (deprecatedPaths.size > 0) {
    const grouped = {};
    deprecatedPaths.forEach((p) => {
      const parts = p.split('.');
      const section = parts.slice(0, 2).join('.');
      if (!grouped[section]) grouped[section] = [];
      grouped[section].push(p);
    });

    console.warn('\n📋 Deprecated properties (missing from tokens):');
    Object.entries(grouped).sort().forEach(([section, paths]) => {
      console.warn(`\n  ${section} (${paths.length})`);
      paths.sort().forEach((p) => {
        console.warn(`    - ${p}`);
      });
    });
    console.warn(`\n  Total: ${deprecatedPaths.size} properties missing from tokens\n`);
  } else {
    console.log('\n✅ All color properties are covered by tokens!\n');
  }

  const manualSections = ['spacing', 'shadows', 'flags', 'colors.gradients'];
  if (!generatedFonts) {
    manualSections.push('fonts');
  }
  if (!stylesPath) {
    manualSections.push('typography');
  }

  if (manualSections.length > 0) {
    console.warn('\n⚠️  Warning: The following sections are NOT generated from tokens/styles and remain manual:');
    manualSections.forEach((section) => console.warn(`  - ${section}`));
    console.warn('These sections are copied from the original theme file.\n');
  }
}

main().catch((err) => {
  console.error('Failed to generate theme:', err);
  process.exitCode = 1;
});
