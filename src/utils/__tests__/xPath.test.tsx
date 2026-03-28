import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '#shared/utils/testUtils';
import { createXPathParam } from '../xPath';

describe('createXPathParam', () => {
  it('returns joined path-param when both provided', () => {
    render(<div />);
    expect(createXPathParam('root', 'code')).toBe('root-code');
  });

  it('returns undefined when path is missing', () => {
    render(<div />);
    // @ts-expect-error testing missing param
    expect(createXPathParam(undefined, 'code')).toBeUndefined();
  });

  it('returns undefined when param is missing', () => {
    render(<div />);
    // @ts-expect-error testing missing param
    expect(createXPathParam('root', undefined)).toBeUndefined();
  });

  it('returns undefined for empty strings', () => {
    render(<div />);
    expect(createXPathParam('', 'x')).toBeUndefined();
    expect(createXPathParam('p', '')).toBeUndefined();
    expect(createXPathParam('', '')).toBeUndefined();
  });
});
