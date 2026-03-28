import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import { localizedInsensitiveOrderBy } from '../sort';

vi.mock('#web-components/types/table', () => ({
  __esModule: true,
  Order: { asc: 'asc', desc: 'desc' },
}));

describe('localizedInsensitiveOrderBy', () => {
  it('sorts strings ascending by field, case-insensitive', () => {
    render(<div />);
    const list = [
      { id: 1, name: 'banana' },
      { id: 2, name: 'Apple' },
      { id: 3, name: 'cherry' },
    ] as any[];

    const result = localizedInsensitiveOrderBy(list, 'name', 'asc' as any, 'en');
    expect(result.map((i) => (i as any).name)).toEqual(['Apple', 'banana', 'cherry']);
  });

  it('sorts strings descending by field', () => {
    const list = [
      { id: 1, name: 'banana' },
      { id: 2, name: 'Apple' },
      { id: 3, name: 'cherry' },
    ] as any[];

    const result = localizedInsensitiveOrderBy(list, 'name', 'desc' as any, 'en');
    expect(result.map((i) => (i as any).name)).toEqual(['cherry', 'banana', 'Apple']);
  });

  it('supports nested paths with lodash.get', () => {
    const list = [
      { id: 1, meta: { title: 'b' } },
      { id: 2, meta: { title: 'a' } },
      { id: 3, meta: { title: 'c' } },
    ] as any[];

    const result = localizedInsensitiveOrderBy(list, 'meta.title', 'asc' as any);
    expect(result.map((i) => (i as any).meta.title)).toEqual(['a', 'b', 'c']);
  });

  // Extra case: does not mutate original list and returns a new array reference
  it('does not mutate the input and returns a new array', () => {
    const list = [
      { id: 1, name: 'b' },
      { id: 2, name: 'a' },
    ] as any[];

    const snapshot = JSON.stringify(list);
    const result = localizedInsensitiveOrderBy(list, 'name', 'asc' as any);
    expect(JSON.stringify(list)).toBe(snapshot);
    expect(result).not.toBe(list);
    expect(result.map((i) => (i as any).name)).toEqual(['a', 'b']);
  });
});
