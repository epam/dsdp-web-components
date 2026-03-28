import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { Builder } from '../Builder/Builder';

// A minimal test harness that subclasses the real Builder to control dependencies safely.
// We DO NOT mock external modules; we only override instance methods on the Builder under test.
class TestableBuilder extends Builder {
  // stubs for formio runtime-provided fields to exercise logic paths
  webform: any = {
    // everyComponent(cb) is used inside highlightInvalidComponents; simulate a few components
    everyComponent: (cb: (comp: any) => void) => {
      this._comps.forEach(cb);
    },
  };

  options: any = { language: 'en' };

  // tracks emitted events
  public emitted: Array<{ name: string; payload: unknown }> = [];

  // components pool for highlightInvalidComponents
  private _comps: any[] = [];

  // expose a configurator for test
  setComponents(comps: any[]) {
    this._comps = comps;
  }

  // override translation helper
  t = (s: string) => s;

  // override emit to collect signals
  emit(name: string, payload?: unknown) {
    this.emitted.push({ name, payload });
  }

  // override dependencies used by editComponent deeper paths to avoid DOM-heavy operations
  // Ensure no side-effects are executed if we ever reach them.
  ce = vi.fn(() => ({}));

  setContent = vi.fn();

  renderTemplate = vi.fn(() => '<div></div>');

  createModal = vi.fn(() => ({
    close: vi.fn(),
  }));

  addEventListener = vi.fn();

  removeEventListener = vi.fn();

  // Provide minimal shape for methods referenced later (not used in the early-return test)
  updateComponent = vi.fn();

  findNamespaceRoot = vi.fn(() => []);
}

describe('Builder.ts', () => {
  let sut: TestableBuilder;

  beforeEach(() => {
    // Construct with minimal element and options required by base class.
    // WebformBuilder accepts (element, options); pass a div to satisfy DOM needs.
    sut = new TestableBuilder(document.createElement('div'), { language: 'en' });
  });

  describe('destroy', () => {
    it('closes dialog if present, then calls super.destroy', () => {
      // Arrange: spy on super.destroy by spying on prototype
      const superDestroy = vi.spyOn(Object.getPrototypeOf(TestableBuilder.prototype), 'destroy');

      const closeSpy = vi.fn();
      // @ts-expect-error access test-only
      sut.dialog = { close: closeSpy };

      // Act
      sut.destroy(true);

      // Assert
      expect(closeSpy).toHaveBeenCalledTimes(1);
      expect(superDestroy).toHaveBeenCalledWith(true);
    });

    it('handles when no dialog is present', () => {
      const superDestroy = vi.spyOn(Object.getPrototypeOf(TestableBuilder.prototype), 'destroy');

      // Ensure dialog is falsy
      // @ts-expect-error test-only
      sut.dialog = null;

      sut.destroy(false);
      expect(superDestroy).toHaveBeenCalledWith(false);
    });
  });

  describe('highlightInvalidComponents', () => {
    it('marks duplicate path components invalid and emits builderFormValidityChange=true', () => {
      // duplicate path "a" -> should set custom validity and flip flag
      const dupA = {
        key: 'compA',
        path: 'a',
        setCustomValidity: vi.fn(),
        error: undefined,
      };
      const dupA2 = {
        key: 'compA2',
        path: 'a',
        setCustomValidity: vi.fn(),
        error: undefined,
      };
      const ok = {
        key: 'compB',
        path: 'b',
        setCustomValidity: vi.fn(),
        error: undefined,
      };

      sut.setComponents([dupA, dupA2, ok]);

      // findRepeatablePaths is a base helper; stub it to force duplicates of 'a'
      sut.findRepeatablePaths = () => ['a'];

      sut.highlightInvalidComponents();

      // comps with duplicate path get error including translated key
      expect(dupA.setCustomValidity).toHaveBeenCalledWith('APIKeyNotUniqueError: compA');
      expect(dupA2.setCustomValidity).toHaveBeenCalledWith('APIKeyNotUniqueError: compA2');
      // non-duplicate untouched (was never called)
      expect(ok.setCustomValidity).not.toHaveBeenCalled();

      // emitted once with true
      expect(sut.emitted).toContainEqual({ name: 'builderFormValidityChange', payload: true });
    });

    it('clears old uniqueness errors for components no longer duplicate and emits ...=false', () => {
      const previouslyError = {
        key: 'compX',
        path: 'x',
        setCustomValidity: vi.fn(),
        error: { message: 'APIKeyNotUniqueError: compX' },
      };
      sut.setComponents([previouslyError]);

      // No duplicates now
      sut.findRepeatablePaths = () => [];

      sut.highlightInvalidComponents();

      // should be cleared
      expect(previouslyError.setCustomValidity).toHaveBeenCalledWith('');
      expect(sut.emitted).toContainEqual({ name: 'builderFormValidityChange', payload: false });
    });
  });

  describe('editComponent (early steps)', () => {
    it('assigns id when missing and returns early if key is falsy (no deep side effects)', () => {
      const comp = { key: '' as unknown as string, id: undefined as unknown, type: 'textfield' };
      const getIdBefore = comp.id;

      sut.editComponent(
        comp,
        {} as unknown,
        false,
        false,
        // original has no id -> forces fallback to generated
        {} as unknown as { id: string },
        {},
      );

      // id should be assigned even if key is falsy (function sets id first)
      expect(comp.id).not.toBe(getIdBefore);
      expect(comp.id).toBeDefined();

      // and because key is falsy, it returns before any deep behavior
      expect(sut.updateComponent).not.toHaveBeenCalled();
      expect(sut.createModal).not.toHaveBeenCalled();
    });
  });
});
