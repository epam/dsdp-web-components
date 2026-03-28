import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import ColoredBox from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
    }),
  };
});

describe('ColoredBox', () => {
  it('renders children and merges provided className with root', () => {
    const { container } = render(
      <ColoredBox className="custom">
        <span data-xpath="child">content</span>
      </ColoredBox>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toBeInTheDocument();
    expect(root.className).toContain('root');
    expect(root.className).toContain('custom');
    expect(screen.getByTestId('child')).toHaveTextContent('content');
  });

  it('renders multiple children nodes', () => {
    const { container } = render(
      <ColoredBox className="x">
        <>
          <span data-xpath="c">A</span>
          <span data-xpath="c">B</span>
        </>
      </ColoredBox>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('root');
    expect(screen.getAllByTestId('c').map((n) => n.textContent).join('')).toBe('AB');
  });

  it('applies only root class when no custom className is provided', () => {
    // extra case: no custom className
    const { container } = render(
      <ColoredBox>
        <div>inner</div>
      </ColoredBox>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toBe('root');
    expect(screen.getByText('inner')).toBeInTheDocument();
  });
});
