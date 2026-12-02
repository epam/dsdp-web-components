import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import DOMPurify from 'dompurify';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/core';
import styles from './HtmlContent.styles';

// Strip all event handlers, scripts, iframes, and dangerous tags by default.
// Links get rel="noopener noreferrer" to prevent tab-napping.
const SANITIZE_CONFIG: DOMPurify.Config = {
  FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button'],
  FORCE_BODY: true,
  ADD_ATTR: ['target'],
};

function addSafeLinkAttrs(node: Element) {
  if (node.tagName === 'A') {
    node.setAttribute('rel', 'noopener noreferrer');
  }
}

DOMPurify.addHook('afterSanitizeAttributes', addSafeLinkAttrs);

export interface HtmlContentProps {
  html?: string;
  /** Load HTML from a link and render it inside a fully sandboxed iframe. Takes precedence over `html`. */
  url?: string;
  /** Rendered over the iframe (inside a relatively positioned container) until the `url` has loaded. */
  loader?: React.ReactNode;
  className?: string;
  /** Render HTML as-is without sanitization inside a fully sandboxed iframe. */
  unmodifiedHtml?: boolean;
}

// Some upstream HTML uses U+00A0 (non-breaking space) instead of a regular space for
// indentation, including inside tag syntax (e.g. "<style type=...>"). Per the HTML5
// tokenizer, U+00A0 isn't valid tag-attribute whitespace, so the browser folds it into the
// tag name instead of recognizing <style>/<script> as such - their contents then render as
// visible text. Normalizing to a regular space keeps tag boundaries valid.
export function normalizeUnmodifiedHtml(html: string): string {
  return html.replace(/\u00A0/g, ' ');
}

const useStyles = makeStyles(styles, { name: 'HtmlContent' });

export default function HtmlContent({
  html = '', url, loader, className, unmodifiedHtml,
}: Readonly<HtmlContentProps>) {
  const classes = useStyles();
  const [isLoading, setIsLoading] = useState(Boolean(url));
  const isIsolated = Boolean(url) || Boolean(unmodifiedHtml);

  useEffect(() => {
    setIsLoading(Boolean(url));
  }, [url]);

  const handleLoad = useCallback(() => setIsLoading(false), []);
  const sanitized = useMemo(
    () => (isIsolated ? '' : (DOMPurify.sanitize(html, SANITIZE_CONFIG) as string)),
    [html, isIsolated],
  );
  const normalizedHtml = useMemo(
    () => (isIsolated ? normalizeUnmodifiedHtml(html) : ''),
    [html, isIsolated],
  );

  if (isIsolated) {
    const iframe = (
      <iframe
        className={clsx(classes.root, className)}
        src={url}
        srcDoc={url ? undefined : normalizedHtml}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        title="isolated-content"
        onLoad={url ? handleLoad : undefined}
      />
    );

    if (!url) {
      return iframe;
    }

    return (
      <div className={classes.container}>
        {iframe}
        {isLoading && loader}
      </div>
    );
  }

  return (
    <div
      className={clsx(classes.root, className)}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
