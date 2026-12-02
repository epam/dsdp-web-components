import React from 'react';
import {
  describe, it, expect, beforeEach, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import HtmlContent, { normalizeUnmodifiedHtml } from '../HtmlContent';

const { mockSanitize, mockAddHook } = vi.hoisted(() => ({
  mockSanitize: vi.fn((html: string) => `SANITIZED:${html}`),
  mockAddHook: vi.fn(),
}));

vi.mock('dompurify', () => ({
  default: {
    sanitize: mockSanitize,
    addHook: mockAddHook,
  },
}));

describe('normalizeUnmodifiedHtml', () => {
  it('replaces every U+00A0 with a regular space', () => {
    expect(normalizeUnmodifiedHtml('a b  c')).toBe('a b  c');
  });

  it('leaves html without U+00A0 unchanged', () => {
    expect(normalizeUnmodifiedHtml('<p>Hello</p>')).toBe('<p>Hello</p>');
  });
});

describe('HtmlContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('default (sanitized) rendering', () => {
    it('renders a div, not an iframe', () => {
      const { container } = render(<HtmlContent html="<p>Hello</p>" />);

      expect(container.querySelector('div')).toBeInTheDocument();
      expect(container.querySelector('iframe')).toBeNull();
    });

    it('calls DOMPurify.sanitize with the provided html', () => {
      render(<HtmlContent html="<p>Hello</p>" />);

      expect(mockSanitize).toHaveBeenCalledWith('<p>Hello</p>', expect.any(Object));
    });

    it('renders the sanitized output from DOMPurify', () => {
      const { container } = render(<HtmlContent html="<p>Hello</p>" />);

      expect(container.innerHTML).toContain('SANITIZED:<p>Hello</p>');
    });

    it('forbids scripts, iframes, and form elements in sanitize config', () => {
      render(<HtmlContent html="<p>Hello</p>" />);

      const config = mockSanitize.mock.calls[0][1] as Record<string, unknown>;
      const forbidden = config.FORBID_TAGS as string[];
      expect(forbidden).toContain('script');
      expect(forbidden).toContain('iframe');
      expect(forbidden).toContain('form');
    });

    it('applies custom className to the wrapper div', () => {
      const { container } = render(<HtmlContent html="<p>Test</p>" className="custom-class" />);

      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  describe('unmodifiedHtml (isolated iframe) rendering', () => {
    const RAW_HTML = '<html><body><script>alert("xss")</script><p>Receipt</p></body></html>';

    it('renders an iframe, not a div', () => {
      const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

      expect(container.querySelector('iframe')).toBeInTheDocument();
      expect(container.querySelector('div')).toBeNull();
    });

    it('skips DOMPurify.sanitize entirely', () => {
      render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

      expect(mockSanitize).not.toHaveBeenCalled();
    });

    it('passes html as-is to srcDoc without any modification', () => {
      const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

      const iframe = container.querySelector('iframe');
      expect(iframe?.getAttribute('srcdoc')).toBe(RAW_HTML);
    });

    it('preserves script tags in srcDoc', () => {
      const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

      expect(container.querySelector('iframe')?.getAttribute('srcdoc')).toContain('<script>');
    });

    it('replaces U+00A0 (non-breaking space) with a regular space in srcDoc', () => {
      const htmlWithNbsp = '<style type="text/css">p{color:red}</style><p>Receipt</p>';
      const { container } = render(<HtmlContent html={htmlWithNbsp} unmodifiedHtml />);

      const srcDoc = container.querySelector('iframe')?.getAttribute('srcdoc');
      expect(srcDoc).toBe('<style type="text/css">p{color:red}</style><p>Receipt</p>');
      expect(srcDoc).not.toContain(' ');
    });

    it('applies custom className to the iframe', () => {
      const { container } = render(
        <HtmlContent html={RAW_HTML} unmodifiedHtml className="receipt-frame" />,
      );

      expect(container.querySelector('iframe')).toHaveClass('receipt-frame');
    });

    describe('isolation from parent', () => {
      it('has a sandbox attribute', () => {
        const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

        expect(container.querySelector('iframe')).toHaveAttribute('sandbox');
      });

      it('does not grant allow-same-origin — prevents iframe from accessing parent DOM', () => {
        const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

        const sandbox = container.querySelector('iframe')?.getAttribute('sandbox') ?? '';
        expect(sandbox).not.toContain('allow-same-origin');
      });

      it('sets referrerPolicy to no-referrer', () => {
        render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

        expect(screen.getByTitle('isolated-content')).toHaveAttribute('referrerpolicy', 'no-referrer');
      });

      it('has no border', () => {
        const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

        const iframe = container.querySelector('iframe') as HTMLIFrameElement;
        expect(getComputedStyle(iframe).borderStyle).toBe('none');
      });

      it('stretches to full container width', () => {
        const { container } = render(<HtmlContent html={RAW_HTML} unmodifiedHtml />);

        const iframe = container.querySelector('iframe') as HTMLIFrameElement;
        expect(getComputedStyle(iframe).width).toBe('100%');
      });
    });
  });
  describe('url (isolated iframe from link) rendering', () => {
    const URL_VALUE = 'about:blank#receipt';
    const loader = <div data-xpath="loader" />;

    it('renders a sandboxed iframe pointing to the url, without srcdoc', () => {
      const { container } = render(<HtmlContent url={URL_VALUE} />);

      const iframe = container.querySelector('iframe');
      expect(iframe?.getAttribute('src')).toBe(URL_VALUE);
      expect(iframe).not.toHaveAttribute('srcdoc');
      expect(iframe?.getAttribute('sandbox') ?? '').not.toContain('allow-same-origin');
      expect(mockSanitize).not.toHaveBeenCalled();
    });

    it('shows a loader until the iframe has loaded', () => {
      render(<HtmlContent url={URL_VALUE} loader={loader} />);

      expect(screen.getByTestId('loader')).toBeInTheDocument();

      fireEvent.load(screen.getByTitle('isolated-content'));

      expect(screen.queryByTestId('loader')).toBeNull();
    });

    it('shows the loader again when the url changes', () => {
      const { rerender } = render(<HtmlContent url={URL_VALUE} loader={loader} />);
      fireEvent.load(screen.getByTitle('isolated-content'));
      expect(screen.queryByTestId('loader')).toBeNull();

      rerender(<HtmlContent url="about:blank#other" loader={loader} />);

      expect(screen.getByTestId('loader')).toBeInTheDocument();
    });

    it('does not show a loader for inline unmodifiedHtml', () => {
      render(<HtmlContent html="<p>Receipt</p>" unmodifiedHtml loader={loader} />);

      expect(screen.queryByTestId('loader')).toBeNull();
    });
  });
});
