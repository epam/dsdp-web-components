import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import ErrorInfoBox from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({ root: 'root' }),
  };
});

describe('ErrorInfoBox', () => {
  it('merges provided className with root and renders single child', () => {
    const { container } = render(
      <ErrorInfoBox className="external">
        <span data-xpath="child">content</span>
      </ErrorInfoBox>,
    );
    const box = container.firstElementChild as HTMLElement;
    expect(box).toBeInTheDocument();
    expect(box.className).toContain('external');
    expect(box.className).toContain('root');
    expect(screen.getByTestId('child')).toHaveTextContent('content');
  });

  it('renders multiple children', () => {
    // extra case: multiple nodes passed as children
    const { container } = render(
      <ErrorInfoBox>
        <span data-xpath="c">A</span>
        <span data-xpath="c">B</span>
      </ErrorInfoBox>,
    );
    const box = container.firstElementChild as HTMLElement;
    expect(box.className).toContain('root');
    const nodes = screen.getAllByTestId('c');
    expect(nodes).toHaveLength(2);
    expect(nodes.map((n) => n.textContent).join('')).toBe('AB');
  });
});
