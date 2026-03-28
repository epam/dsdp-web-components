import {
  describe, it, expect, vi,
} from 'vitest';
import React, { forwardRef } from 'react';
import { render, fireEvent } from '@testing-library/react';
import {
  assignMultipleRefs,
  b64UrlDecodeUnicode,
  sanitizeCSSSize,
  getScrollBarWidth,
  getGridClassName,
  getGridOffsetClassName,
  useEventCallback,
} from '../common';

describe('common', () => {
  describe('assignMultipleRefs', () => {
    it('forwardedRef should be called', () => {
      const forwardedRef = vi.fn();
      const localRef = { current: '' };
      assignMultipleRefs({ el: 'el' }, localRef, forwardedRef);
      expect(localRef).toStrictEqual({ current: { el: 'el' } });
      expect(forwardedRef).toBeCalled();
    });
    it('forwardedRef should assign value from node', () => {
      const forwardedRef = { current: null as unknown };
      const localRef = { current: '' };
      assignMultipleRefs({ el: 'el' }, localRef, forwardedRef);
      expect(localRef).toStrictEqual({ current: { el: 'el' } });
      expect(forwardedRef).toStrictEqual({ current: { el: 'el' } });
    });
    it('handles null forwardedRef', () => {
      const localRef = { current: null as unknown };
      assignMultipleRefs({ el: 'el' }, localRef, null);
      expect(localRef.current).toStrictEqual({ el: 'el' });
    });
  });

  describe('b64DecodeUnicode', () => {
    it('should correctly decode cyrilic in base64Url format', () => {
      expect(b64UrlDecodeUnicode(
        'eyJyb2xlIjogItC90LXQstCw0LvRltC00L3QsCDRgNC-0LvRjCDQtNC70Y8g0L_RgNC40LfQvdCw0YfQtdC90L3RjyJ9',
      )).toEqual('{"role": "невалідна роль для призначення"}');
    });
    it('throws on invalid base64url length (pad === 1)', () => {
      expect(() => b64UrlDecodeUnicode('a')).toThrow(/InvalidLengthError/i);
    });
  });

  describe('sanitizeCSSSize', () => {
    it('should return value as is if argument is string', () => {
      expect(sanitizeCSSSize('42px')).toEqual('42px');
    });
    it('should return value in px if argument is number', () => {
      expect(sanitizeCSSSize(84)).toEqual('84px');
    });
  });

  describe('scrollbar and grid helpers', () => {
    it('getScrollBarWidth returns a non-negative number', () => {
      const width = getScrollBarWidth();
      expect(typeof width).toBe('number');
      expect(width).toBeGreaterThanOrEqual(0);
    });

    it('getGridClassName builds class properly', () => {
      expect(getGridClassName('sm', 6)).toBe('MuiGrid-grid-sm-6');
    });

    it('getGridOffsetClassName builds class properly', () => {
      expect(getGridOffsetClassName('md', 3)).toBe('MuiGrid-grid-md-offset-3');
    });
  });

  describe('useEventCallback', () => {
    it('calls the latest handler while keeping a stable callback', () => {
      type Props = { onClick: () => void };

      const TestBtn = forwardRef<HTMLButtonElement, Props>(({ onClick }, _ref) => {
        const stable = useEventCallback(onClick);
        return (
          <button type="button" onClick={() => stable()}>Click</button>
        );
      });

      const first = vi.fn();
      const second = vi.fn();

      const { rerender, getByText } = render(<TestBtn onClick={first} />);
      const btn = getByText('Click');

      fireEvent.click(btn);
      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(0);

      rerender(<TestBtn onClick={second} />);
      fireEvent.click(btn);
      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(1);
    });
  });
});
