import {
  ForwardedRef,
  MutableRefObject, useCallback, useLayoutEffect, useRef,
} from 'react';

export const assignMultipleRefs = (
  node: unknown,
  localRef: MutableRefObject<unknown>,
  forwardedRef: ForwardedRef<unknown>,
) => {
  // eslint-disable-next-line no-param-reassign
  localRef.current = node;
  if (typeof forwardedRef === 'function') {
    forwardedRef(node);
  } else if (forwardedRef) {
    // eslint-disable-next-line no-param-reassign
    forwardedRef.current = node;
  }
};

const b64FromB64Url = (b64: string) => {
  // Replace non-url compatible chars with base64 standard chars
  let output = b64
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  // Pad out with standard base64 required padding characters
  const pad = output.length % 4;
  if (pad) {
    if (pad === 1) {
      throw new Error('InvalidLengthError: Input base64url string is the wrong length to determine padding');
    }
    output += new Array(5 - pad).join('=');
  }

  return output;
};

export const b64UrlDecodeUnicode = (urlStr: string) => {
  const str = b64FromB64Url(urlStr);
  return decodeURIComponent(Array.prototype.map.call(atob(str), (c) => {
    return `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`;
  }).join(''));
};

export function getScrollBarWidth() {
  const el = document.createElement('div');
  el.style.cssText = 'overflow:scroll; visibility:hidden; position:absolute;';
  document.body.appendChild(el);
  const width = el.offsetWidth - el.clientWidth;
  el.remove();
  return width;
}

export function getGridClassName(breakpoint: string, size: number): string {
  return `MuiGrid-grid-${breakpoint}-${size}`;
}

export function getGridOffsetClassName(breakpoint: string, size: number): string {
  return `MuiGrid-grid-${breakpoint}-offset-${size}`;
}

export const sanitizeCSSSize: (value: string | number) => string = (value) => {
  // lineHeight accepts number as is, so writing this helper to be sure
  // or the lineHeight would be set to 2800% instead of 28px
  return typeof value === 'number' ? `${value}px` : value;
};

export function useEventCallback<T extends CallableFunction>(fn: T): T {
  const ref = useRef<T>(fn);
  useLayoutEffect(() => {
    ref.current = fn;
  });
  //  we need this realization because of react bug
  // https://github.com/facebook/react/issues/14099#issuecomment-440013892
  // @ts-expect-error -- we know that ref.current is assign in useLayoutEffect above
  return useCallback((...args: Parameters<T>) => (0, ref.current)(...args), []) as unknown as T;
}
