import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import Base64ToSvg from '../index';

// Minimal valid SVG
const SVG_BASE64 = 'PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjwvc3ZnPg==';

describe('Base64ToSvg', () => {
  it('decodes base64, appends SVG element into container and calls onLoad', () => {
    const onLoad = vi.fn();
    const { container } = render(<Base64ToSvg logoBase64={SVG_BASE64} onLoad={onLoad} className="wrap" />);
    const root = container.firstElementChild as HTMLElement;

    expect(root).toBeInTheDocument();
    expect(root.className).toContain('wrap');

    const svg = root.querySelector('svg');

    expect(svg).not.toBeNull();
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it('cleans previous content on rerender so SVG is not duplicated', () => {
    const { container, rerender } = render(<Base64ToSvg logoBase64={SVG_BASE64} className="c" />);
    let root = container.firstElementChild as HTMLElement;

    expect(root.querySelectorAll('svg').length).toBe(1);

    rerender(<Base64ToSvg logoBase64={SVG_BASE64} className="c" />);
    root = container.firstElementChild as HTMLElement;

    expect(root.querySelectorAll('svg').length).toBe(1);
  });

  it('works without onLoad prop', () => {
    // extra case: omitting onLoad still renders SVG without errors
    const { container } = render(<Base64ToSvg logoBase64={SVG_BASE64} />);
    const root = container.firstElementChild as HTMLElement;

    expect(root.querySelector('svg')).not.toBeNull();
  });
});
