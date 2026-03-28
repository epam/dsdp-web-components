import React from 'react';
import {
  describe, it, expect, vi, beforeAll, afterAll, beforeEach,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import SvgUrlImage from '../index';

class FakeXHR {
  static readonly last?: FakeXHR;

  responseType = '';

  responseXML: Document | null = null;

  onload: (() => void) | null = null;

  open() {
    // keep reference
  }

  send() {
    this.responseXML = new DOMParser()
      .parseFromString('<svg xmlns="http://www.w3.org/2000/svg"></svg>', 'image/svg+xml');
    this.onload?.();
  }

  set onreadystatechange(_: any) {
    // noop
  }
}
let originalXHR: any;

describe('SvgUrlImage', () => {
  beforeAll(() => {
    originalXHR = (global as any).XMLHttpRequest;
  });
  beforeEach(() => {
    (global as any).XMLHttpRequest = FakeXHR as any;
  });
  afterAll(() => {
    (global as any).XMLHttpRequest = originalXHR;
  });

  it('fetches and appends SVG content, calls onLoad, and applies className', () => {
    const onLoad = vi.fn();
    const { container } = render(<SvgUrlImage url="/icon.svg" onLoad={onLoad} className="wrap" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toBeInTheDocument();
    expect(root.className).toContain('wrap');
    const svg = root.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it('clears previous SVG on rerender (url change) so only one SVG remains', () => {
    const { container, rerender } = render(<SvgUrlImage url="/a.svg" className="x" />);
    let root = container.firstElementChild as HTMLElement;
    expect(root.querySelectorAll('svg').length).toBe(1);

    rerender(<SvgUrlImage url="/b.svg" className="x" />);
    root = container.firstElementChild as HTMLElement;
    expect(root.querySelectorAll('svg').length).toBe(1);
  });

  it('works without onLoad provided', () => {
    // extra case: no onLoad should still append SVG without errors
    const { container } = render(<SvgUrlImage url="/no-callback.svg" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.querySelector('svg')).not.toBeNull();
  });
});
