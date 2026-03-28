import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import { FileCell } from '../FileCell';

vi.mock('@material-ui/core', async () => {
  const actual = await vi.importActual<any>('@material-ui/core');
  return {
    ...actual,
    makeStyles:
      () => () => ({
        linkContainer: 'linkContainer',
        link: 'link',
        icon: 'icon',
        text: 'text',
      }),
  };
});

vi.mock('@material-ui/icons/AttachFile', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="attach-icon" className={className} />,
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({
    to, download, classes, leftIcon, children,
  }: any) => (
    <a
      data-xpath="inline-button"
      href={to}
      download={download}
      data-class-link={classes?.link || ''}
    >
      {leftIcon}
      {children}
    </a>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, component, className, children,
  }: any) => (
    <span data-xpath="typography" data-variant={variant} data-component={component} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/Form/utils', async (orig) => {
  const mod = await orig<any>();
  return {
    __esModule: true,
    ...mod,
    getFileName: (f: any) => (f?.name ? `${f.name}-name` : 'file-name'),
  };
});

describe('FileCell', () => {
  const columnDefinition = { property: 'files' } as any;

  it('renders file links with icon, download attribute and text using getFileName', () => {
    const item = {
      files: [
        { url: '/a', name: 'doc.pdf' },
        { url: '/b', name: 'img.png' },
      ],
    } as any;

    render(
      <FileCell
        columnDefinition={columnDefinition}
        component={{ uploadOnly: false } as any}
        item={item}
      />,
    );

    const links = screen.getAllByTestId('inline-button');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/a');
    expect(links[0]).toHaveAttribute('download', 'doc.pdf-name');
    expect(links[0]).toHaveAttribute('data-class-link', 'link');
    expect(links[1]).toHaveAttribute('href', '/b');
    expect(links[1]).toHaveAttribute('download', 'img.png-name');

    const icons = screen.getAllByTestId('attach-icon');
    expect(icons).toHaveLength(2);

    const texts = screen.getAllByTestId('typography');
    expect(texts[0]).toHaveTextContent('doc.pdf-name');
    expect(texts[1]).toHaveTextContent('img.png-name');
  });

  it('renders joined file names when uploadOnly=true without links', () => {
    const item = {
      files: [
        { url: '/x', name: 'a.txt' },
        { url: '/y', name: 'b.txt' },
      ],
    } as any;

    render(
      <FileCell
        columnDefinition={columnDefinition}
        component={{ uploadOnly: true } as any}
        item={item}
      />,
    );

    expect(screen.getByText('a.txt, b.txt')).toBeInTheDocument();
    expect(screen.queryByTestId('inline-button')).toBeNull();
  });

  // Extra case: non-array value results in no output
  it('renders nothing when value at property is not an array', () => {
    const item = { files: { url: '/x', name: 'a.txt' } } as any;
    render(
      <FileCell
        columnDefinition={columnDefinition}
        component={{ uploadOnly: false } as any}
        item={item}
      />,
    );
    expect(screen.queryByTestId('inline-button')).toBeNull();
  });
});
