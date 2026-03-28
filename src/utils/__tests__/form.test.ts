import { describe, it, expect } from 'vitest';
import { checkUniqueKeys } from '../form';
import { FormComponent } from '../../components/Form/types';

describe('form utils', () => {
  describe('checkUniqueKeys', () => {
    it('returns false when all keys are unique', () => {
      const components = [
        { type: 'day', key: 'dateTime' },
        { type: 'day', key: 'dateTime1' },
      ] as FormComponent[];

      expect(checkUniqueKeys(components)).toBe(false);
    });

    it('returns true when duplicate keys found at the same path', () => {
      const components = [
        { type: 'editgridLatest', key: 'editgridLatest' },
        { type: 'editgridLatest', key: 'editgridLatest' },
      ] as unknown as FormComponent[];

      expect(checkUniqueKeys(components, 'editgridLatest', 'editgridLatest')).toBe(true);
    });

    it('detects duplicates inside nested components', () => {
      const components = [
        {
          type: 'container',
          key: 'wrap',
          components: [
            { type: 'textfield', key: 'a' },
            { type: 'textfield', key: 'b' },
          ],
        },
        {
          type: 'container',
          key: 'wrap2',
          components: [
            { type: 'textfield', key: 'a' }, // same key but different path -> should be fine
            { type: 'textfield', key: 'c' },
          ],
        },
      ] as unknown as FormComponent[];

      expect(checkUniqueKeys(components)).toBe(false);
    });

    it('flags duplicate within the same container path', () => {
      const components = [
        {
          type: 'container',
          key: 'group',
          components: [
            { type: 'textfield', key: 'dup' },
            { type: 'textfield', key: 'dup' }, // duplicate within the same path
          ],
        },
      ] as unknown as FormComponent[];

      expect(checkUniqueKeys(components, 'group.dup', 'dup')).toBe(true);
    });
  });
});
