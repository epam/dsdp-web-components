import {
  describe, it, expect, vi,
} from 'vitest';

// Import the settings factory after mocking.
import settingsFactory from '../CustomEditGridSettings';

// Mock baseEditGridForm to return the passed configuration so we can inspect it directly.
vi.mock('formiojs/components/editgrid/EditGrid.form', () => ({
  __esModule: true,
  default: (arg: any) => arg,
}));

describe('CustomEditGridSettings', () => {
  it('includes display fields and their conditionals', () => {
    const form = settingsFactory();
    const display = form.find((s: any) => s.key === 'display');
    expect(display).toBeDefined();

    const displayKeys = display.components.map((c: any) => c.key).filter(Boolean);
    expect(displayKeys).toContain('multipleSelection');
    expect(displayKeys).toContain('readOnly');
    expect(displayKeys).toContain('hideViewButton');
    expect(displayKeys).toContain('disableAddingRemovingRows');
    expect(displayKeys).toContain('disabled');
    expect(displayKeys).toContain('quickSearch');

    const hideViewBtn = display.components.find((c: any) => c.key === 'hideViewButton');
    expect(typeof hideViewBtn.customConditional).toBe('function');
    expect(hideViewBtn.customConditional({ data: { readOnly: true } })).toBe(true);

    const disableAdding = display.components.find((c: any) => c.key === 'disableAddingRemovingRows');
    expect(typeof disableAdding.customConditional).toBe('function');
    // disableAddingRemovingRows customConditional returns !context.data.readOnly
    expect(disableAdding.customConditional({ data: { readOnly: true } })).toBe(false);

    const disabled = display.components.find((c: any) => c.key === 'disabled');
    expect(typeof disabled.customConditional).toBe('function');
    // disabled customConditional returns !context.data.readOnly
    expect(disabled.customConditional({ data: { readOnly: true } })).toBe(false);
  });

  it('templates contains removeRow and removeRowText with expected properties', () => {
    const form = settingsFactory();
    const templates = form.find((s: any) => s.key === 'templates');
    expect(templates).toBeDefined();

    const removeRow = templates.components.find((c: any) => c.key === 'removeRow');
    expect(removeRow).toBeDefined();
    expect(removeRow.hidden).toBe(true);
    expect(removeRow.overrideEditForm).toBe(true);

    const removeRowText = templates.components.find((c: any) => c.key === 'removeRowText');
    expect(removeRowText).toBeDefined();
    expect(removeRowText.type).toBe('textfield');
    expect(removeRowText.customDefaultValue).toEqual(
      expect.stringContaining('data.removeRow'),
    );
  });

  it('data contains optimizedRendering checkbox', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');
    expect(data).toBeDefined();

    const optimized = data.components.find((c: any) => c.key === 'optimizedRendering');
    expect(optimized).toBeDefined();
    expect(optimized.type).toBe('checkbox');
    expect(optimized.input).toBe(true);
  });

  it('validation contains validate.maxLength default and max set to 50', () => {
    const form = settingsFactory();
    const validation = form.find((s: any) => s.key === 'validation');
    expect(validation).toBeDefined();

    const maxComp = validation.components.find((c: any) => c.key === 'validate.maxLength');
    expect(maxComp).toBeDefined();
    expect(maxComp.defaultValue).toBe(50);
    expect(maxComp.validate).toBeDefined();
    expect(maxComp.validate.max).toBe(50);
  });

  it('logic rowActions validation behaves as validateRecordAction expects', () => {
    const form = settingsFactory();
    const logic = form.find((s: any) => s.key === 'logic');
    expect(logic).toBeDefined();

    const rowActions = logic.components.find((c: any) => c.key === 'rowActions');
    expect(rowActions).toBeDefined();
    expect(rowActions.type).toBe('datagrid');
    expect(Array.isArray(rowActions.components)).toBe(true);

    const labelComp = rowActions.components.find((c: any) => c.key === 'label');
    const codeComp = rowActions.components.find((c: any) => c.key === 'code');
    expect(labelComp).toBeDefined();
    expect(codeComp).toBeDefined();

    // When there are more than 1 rowAction and label is missing -> required
    const res1 = labelComp.validate.custom({
      row: {},
      data: { rowActions: [{}, {}] },
    });
    expect(res1).toBe('required');

    // When second field exists but first is missing -> required
    const res2 = labelComp.validate.custom({
      row: { code: 'C' },
      data: { rowActions: [{}] },
    });
    expect(res2).toBe('required');

    // When both present -> true
    const res3 = labelComp.validate.custom({
      row: { code: 'C', label: 'L' },
      data: { rowActions: [{}] },
    });
    expect(res3).toBe(true);

    // Similar for code field: missing code when label present -> required
    const res4 = codeComp.validate.custom({
      row: { label: 'L' },
      data: { rowActions: [{}] },
    });
    expect(res4).toBe('required');

    // Both present for code -> true
    const res5 = codeComp.validate.custom({
      row: { code: 'C', label: 'L' },
      data: { rowActions: [{}] },
    });
    expect(res5).toBe(true);
  });
});
