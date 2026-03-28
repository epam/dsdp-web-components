import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import Navbar from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    Box: ({ className, children, ...rest }: any) => (
      <div data-xpath="box" data-class={className || ''} {...rest}>
        {children}
      </div>
    ),
    makeStyles: () => () => ({ container: 'container-class', box: 'box-class' }),
  };
});

vi.mock('#web-components/components/Divider', () => ({
  __esModule: true,
  default: () => <hr data-xpath="divider" />,
}));

describe('Navbar', () => {
  it('renders wrapper with data-xpath and merges className; children are inside Toolbar and Divider is present', () => {
    const { container } = render(
      <Navbar data-xpath="nav.path" className="extra">
        <span data-xpath="slot">Inside</span>
      </Navbar>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-xpath', 'nav.path');
    expect(root.className).toContain('extra');

    const slot = screen.getByTestId('slot');
    expect(slot).toBeInTheDocument();
    expect(slot.closest('.MuiToolbar-root')).not.toBeNull();
    expect(root.querySelector('.MuiAppBar-root')).not.toBeNull();

    expect(screen.getByTestId('divider')).toBeInTheDocument();
  });

  it('renders without custom className and accepts different data-xpath', () => {
    // extra case: no className prop provided
    const { container } = render(
      <Navbar data-xpath="x.y.z">
        <button type="button">Action</button>
      </Navbar>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-xpath', 'x.y.z');
    expect(root.className).not.toContain('extra');
    expect(root.querySelector('.MuiToolbar-root')).not.toBeNull();
  });
});
