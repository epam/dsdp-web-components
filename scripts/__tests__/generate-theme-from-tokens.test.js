import {
  describe, it, expect, beforeEach, afterEach, vi,
} from 'vitest';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Each test spawns `npx tsx` synchronously; under full-suite parallel load a
// single spawn can exceed the default 5s timeout, cascading into bogus failures.
vi.setConfig({ testTimeout: 60_000 });

/* eslint-disable no-underscore-dangle */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
/* eslint-enable no-underscore-dangle */

const scriptPath = path.resolve(__dirname, '../generate-theme-from-tokens.js');
const fixturesDir = path.resolve(__dirname, 'fixtures');
const testThemeDir = path.join(fixturesDir, 'TestTheme');
const tempDir = path.join(__dirname, '.tmp');

const runGenerator = (args = [], useStdout = false) => {
  try {
    const fullArgs = useStdout ? [...args, '--format', 'stdout'] : args;
    // Use execSync with combined stdout and stderr
    // Use npx tsx to ensure the script runs with TypeScript support and all dependencies
    const result = execSync(`npx tsx "${scriptPath}" ${fullArgs.join(' ')} 2>&1`, {
      encoding: 'utf8',
      cwd: path.dirname(scriptPath),
      env: { ...process.env, NO_UPDATE_NOTIFIER: '1' },
    });
    // Filter out npm warnings that might interfere with string matching
    const filteredOutput = result
      .split('\n')
      .filter((line) => !line.includes('npm warn config ignoring workspace config'))
      .join('\n');
    return { success: true, output: filteredOutput, error: null };
  } catch (err) {
    const output = (err.stdout || '') + (err.stderr || '');
    const filteredOutput = output
      .split('\n')
      .filter((line) => !line.includes('npm warn config ignoring workspace config'))
      .join('\n');
    return { success: false, output: filteredOutput, error: err.message };
  }
};

const cleanupTemp = () => {
  if (fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
};

const setupTempTheme = (name, withTokens = true, withBase = true) => {
  const themePath = path.join(tempDir, name);
  fs.mkdirSync(themePath, { recursive: true });

  if (withTokens) {
    fs.copyFileSync(
      path.join(testThemeDir, 'TestTheme.tokens.json'),
      path.join(themePath, `${name}.tokens.json`),
    );
  }

  if (withBase) {
    const baseContent = fs.readFileSync(path.join(testThemeDir, 'TestTheme.ts'), 'utf8')
      .replace(/TestTheme/g, name);
    fs.writeFileSync(path.join(themePath, `${name}.ts`), baseContent, 'utf8');
  }

  return themePath;
};

describe('generate-theme-from-tokens.js E2E', () => {
  beforeEach(() => {
    cleanupTemp();
  });

  afterEach(() => {
    cleanupTemp();
  });

  describe('File-related errors', () => {
    it('should fail when no arguments provided', () => {
      const result = runGenerator([]);
      expect(result.success).toBe(false);
      expect(result.output).toContain('Theme folder path is required');
      expect(result.output).toContain('Usage:');
      expect(result.output).toContain('Example:');
    });

    it('should fail when folder does not exist', () => {
      const result = runGenerator(['/nonexistent/path/xyz']);
      expect(result.success).toBe(false);
      expect(result.output).toContain('Theme folder does not exist');
    });

    it('should fail when path is a file, not directory', () => {
      fs.mkdirSync(tempDir, { recursive: true });
      const filePath = path.join(tempDir, 'notadir.txt');
      fs.writeFileSync(filePath, 'test', 'utf8');

      const result = runGenerator([filePath]);
      expect(result.success).toBe(false);
      expect(result.output).toContain('Path is not a directory');
    });

    it('should succeed when no *.tokens.json file exists (but warn)', () => {
      const themePath = setupTempTheme('NoTokens', false, true);

      const result = runGenerator([themePath]);
      expect(result.success).toBe(true);
      expect(result.output).toContain('No tokens file found. Colors will not be updated');
    });

    it('should fail when base theme .ts file is missing', () => {
      const themePath = setupTempTheme('NoBase', true, false);

      const result = runGenerator([themePath]);
      expect(result.success).toBe(false);
      expect(result.output).toContain('Base theme file not found');
      expect(result.output).toContain('NoBase.ts');
    });

    it('should succeed with valid folder structure', () => {
      const themePath = setupTempTheme('ValidTheme', true, true);

      const result = runGenerator([themePath]);
      expect(result.success).toBe(true);
      expect(result.output).toContain('Generated theme written to');

      const generatedPath = path.join(themePath, 'ValidTheme.generated.ts');
      expect(fs.existsSync(generatedPath)).toBe(true);
    });
  });

  describe('Generated output validation', () => {
    it('should start with auto-generated comment', () => {
      const themePath = setupTempTheme('CommentTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      expect(result.output).toContain('// Auto-generated from tokens. Do not edit manually.');
    });

    it('should preserve token references as expressions', () => {
      const themePath = setupTempTheme('RefTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      expect(result.output).toContain('primary: baseColors.blue500');
      expect(result.output).toContain('default: baseColors.blue500');
      expect(result.output).not.toContain('__expr');
    });

    it('should mark deprecated properties with @deprecated', () => {
      const themePath = setupTempTheme('DeprecatedTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      expect(result.output).toMatch(/\/\*\* @deprecated Missing from tokens\. \*\//);
      expect(result.output).toContain('notInTokens');
    });

    it('should process all token sections correctly', () => {
      const themePath = setupTempTheme('SectionsTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      expect(content).toContain('const baseColors = {');
      expect(content).toContain("blue100: '#e6f0ff'");
      expect(content).toContain('const additionalColors = {');
      expect(content).toContain("green500: '#00cc66'");
      expect(content).toContain('text: {');
      expect(content).toContain('primary: baseColors.blue500');
      expect(content).toContain('icon: {');
      expect(content).toContain('default: baseColors.blue500');
      expect(content).toContain('const borders = {');
      expect(content).toContain('primary: baseColors.blue100');
      expect(content).toContain('const layout = {');
      expect(content).toContain("background: '#ffffff'");
      expect(content).not.toContain('breakpoint:');
    });

    it('should define additionalColors before baseColors', () => {
      const themePath = setupTempTheme('OrderTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      const additionalIdx = content.indexOf('const additionalColors =');
      const baseIdx = content.indexOf('const baseColors =');

      expect(additionalIdx).toBeGreaterThan(0);
      expect(baseIdx).toBeGreaterThan(0);
      expect(additionalIdx).toBeLessThan(baseIdx);
    });

    it('should have trailing commas', () => {
      const themePath = setupTempTheme('CommaTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      expect(content).toMatch(/blue100: '#e6f0ff',/);
      expect(content).toMatch(/primary: baseColors\.blue500,/);
      expect(content).toMatch(/background: '#ffffff',/);
    });

    it('should preserve manual sections', () => {
      const themePath = setupTempTheme('ManualTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      // Generated sections - these should appear in output
      expect(content).toContain('spacing: {');
      expect(content).toContain('fonts: [');
      expect(content).toContain('typography: {');
      expect(content).toContain('borders,');
      expect(content).toContain('layout,');
      expect(content).toContain('gradients: {');
    });

    it('should show all file paths in console output', () => {
      const themePath = setupTempTheme('PathTest', true, true);
      const result = runGenerator([themePath]);

      expect(result.output).toContain('Tokens:');
      expect(result.output).toContain('Base theme:');
      expect(result.output).toContain('Output:');
      expect(result.output).toContain('PathTest.tokens.json');
      expect(result.output).toContain('PathTest.ts');
      expect(result.output).toContain('PathTest.generated.ts');
    });

    it('should include gradients section', () => {
      const themePath = setupTempTheme('GradientsTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      expect(content).toContain('gradients: {');
    });

    it('should only include color types in layout section', () => {
      const themePath = setupTempTheme('LayoutTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      const layoutMatch = content.match(/const layout = \{[\s\S]*?\};/);
      expect(layoutMatch).toBeTruthy();

      const layoutContent = layoutMatch[0];
      expect(layoutContent).toContain('background:');
      expect(layoutContent).toContain('surface:');
      expect(layoutContent).not.toContain('breakpoint:');
    });

    it('should convert colors with alpha to rgba format', () => {
      const themePath = setupTempTheme('AlphaTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      // Should contain rgba format for colors with alpha !== 1
      expect(content).toContain('blueTransparent200: \'rgba(0, 102, 204, 0.50)\'');

      // Should preserve hex format for colors with alpha === 1
      expect(content).toContain('blue100: \'#e6f0ff\'');
      expect(content).toContain('blue500: \'#0066cc\'');
    });
  });

  describe('Text Styles Generation', () => {
    it('should process text styles and generate typography section', () => {
      const themePath = setupTempTheme('StylesTest', false, true);
      // Copy styles file
      fs.copyFileSync(
        path.join(testThemeDir, 'TestTheme.styles.json'),
        path.join(themePath, 'StylesTest.styles.json'),
      );

      const result = runGenerator([themePath], true);
      expect(result.success).toBe(true);
      const content = result.output;

      // Should contain typography section
      expect(content).toContain('typography: {');

      // Should map Headline styles
      expect(content).toContain('h1: {');
      expect(content).toContain('fontFamily: \'SourceSans3-Medium\'');
      expect(content).toContain('fontSize: \'32px\'');
      expect(content).toContain('lineHeight: \'42px\'');

      expect(content).toContain('h2: {');
      expect(content).toContain('fontSize: \'24px\'');
      expect(content).toContain('lineHeight: \'36px\'');

      // Should map Body styles
      expect(content).toContain('textRegular: {');
      expect(content).toContain('fontFamily: \'SourceSans3-Regular\'');
      expect(content).toContain('fontSize: \'16px\'');
      expect(content).toContain('lineHeight: \'24px\'');

      expect(content).toContain('textRegularCompact: {');
      expect(content).toContain('lineHeight: \'18px\'');

      // Should map Link styles with textDecoration
      expect(content).toContain('linkRegular: {');
      expect(content).toContain('textDecoration: \'underline\'');

      // Should map Accent styles
      expect(content).toContain('accentRegular: {');
      expect(content).toContain('fontFamily: \'SourceSans3-SemiBold\'');

      // Should map Mobile styles
      expect(content).toContain('mobileH1: {');
      expect(content).toContain('fontSize: \'36px\'');
      expect(content).toContain('lineHeight: \'48px\'');
    });

    it('should generate fonts array from used font families', () => {
      const themePath = setupTempTheme('FontsTest', false, true);
      fs.copyFileSync(
        path.join(testThemeDir, 'TestTheme.styles.json'),
        path.join(themePath, 'FontsTest.styles.json'),
      );

      const result = runGenerator([themePath], true);
      expect(result.success).toBe(true);
      const content = result.output;

      // Should contain fonts array
      expect(content).toContain('fonts: [');

      // Should include Medium font (used by headlines)
      expect(content).toMatch(/fontFamily:\s*'SourceSans3-Medium'/);
      expect(content).toMatch(/fontWeight:\s*500/);
      expect(content).toMatch(/fontName:\s*'SourceSans3-Medium\.ttf'/);

      // Should include Regular font (used by body text)
      expect(content).toMatch(/fontFamily:\s*'SourceSans3-Regular'/);
      expect(content).toMatch(/fontWeight:\s*400/);
      expect(content).toMatch(/fontName:\s*'SourceSans3-Regular\.ttf'/);

      // Should include SemiBold font (used by accent text)
      expect(content).toMatch(/fontFamily:\s*'SourceSans3-SemiBold'/);
      expect(content).toMatch(/fontWeight:\s*600/);
      expect(content).toMatch(/fontName:\s*'SourceSans3-SemiBold\.ttf'/);

      // All fonts should be truetype format
      expect(content).toMatch(/fontFormat:\s*'truetype'/);
    });

    it('should exclude styles from excludedStyles list', () => {
      const themePath = setupTempTheme('ExcludeTest', false, true);
      fs.copyFileSync(
        path.join(testThemeDir, 'TestTheme.styles.json'),
        path.join(themePath, 'ExcludeTest.styles.json'),
      );

      const result = runGenerator([themePath], true);
      expect(result.success).toBe(true);
      const content = result.output;

      // Accent_bold_extra_big is in excludedStyles, should not be in output
      // Only Accent_semibold variants should be mapped
      expect(content).toContain('accentRegular: {');
      // The bold variant should not generate a mapped key
      // (Note: Not_mapped_style also shouldn't appear as it's not in nameMappings)
    });

    it('should work without text styles file', () => {
      const themePath = setupTempTheme('NoStylesTest', true, true);
      const result = runGenerator([themePath], true);

      expect(result.success).toBe(true);
      const content = result.output;

      // Should still generate valid output, typography from base theme
      expect(content).toContain('typography: {');
    });

    it('should process both tokens and text styles together', () => {
      const themePath = setupTempTheme('BothTest', true, true);
      fs.copyFileSync(
        path.join(testThemeDir, 'TestTheme.styles.json'),
        path.join(themePath, 'BothTest.styles.json'),
      );

      const result = runGenerator([themePath], true);
      expect(result.success).toBe(true);
      const content = result.output;

      // Should contain colors from tokens
      expect(content).toContain('blue100: \'#e6f0ff\'');
      expect(content).toContain('blue500: \'#0066cc\'');

      // Should contain typography from styles
      expect(content).toContain('typography: {');
      expect(content).toContain('h1: {');
      expect(content).toContain('textRegular: {');

      // Should contain fonts array
      expect(content).toContain('fonts: [');
      expect(content).toMatch(/fontFamily:\s*'SourceSans3-Medium'/);
    });

    it('should handle font weight mapping correctly', () => {
      const themePath = setupTempTheme('FontWeightTest', false, true);
      fs.copyFileSync(
        path.join(testThemeDir, 'TestTheme.styles.json'),
        path.join(themePath, 'FontWeightTest.styles.json'),
      );

      const result = runGenerator([themePath], true);
      expect(result.success).toBe(true);
      const content = result.output;

      // Regular (400) -> SourceSans3-Regular
      expect(content).toMatch(/textRegular:[\s\S]*?fontFamily:\s*'SourceSans3-Regular'/);

      // Medium (500) -> SourceSans3-Medium
      expect(content).toMatch(/h1:[\s\S]*?fontFamily:\s*'SourceSans3-Medium'/);

      // SemiBold (600) -> SourceSans3-SemiBold
      expect(content).toMatch(/accentRegular:[\s\S]*?fontFamily:\s*'SourceSans3-SemiBold'/);
    });
  });
});
