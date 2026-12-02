import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import Tag from '../Tag';

vi.mock('../Tag.styles', () => ({
  default: () => ({
    root: {}, filled: {}, outlined: {}, disabled: {}, hovered: {}, pressed: {},
  }),
}));

describe('Tag', () => {
  it('renders children inside a filled tag by default', () => {
    render(<Tag>Label</Tag>);
    expect(screen.getByText('Label')).toBeInTheDocument();
  });

  it('renders the outlined variant', () => {
    const { container } = render(<Tag variant="outlined">Outlined</Tag>);
    expect(container.querySelector('span')).toBeInTheDocument();
    expect(screen.getByText('Outlined')).toBeInTheDocument();
  });

  it('applies the disabled state', () => {
    render(<Tag disabled>Disabled</Tag>);
    expect(screen.getByText('Disabled')).toBeInTheDocument();
  });

  it('supports forced hover and pressed appearances with a custom class', () => {
    const { container } = render(
      <Tag forceHover forcePressed className="extra">
        Visual
      </Tag>,
    );
    expect(container.querySelector('span.extra')).toBeInTheDocument();
  });
});
