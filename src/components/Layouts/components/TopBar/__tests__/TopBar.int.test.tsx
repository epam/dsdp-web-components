import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import TopBar from '../index';

describe('TopBar', () => {
  it('renders name when both name and fullName provided and shows children', () => {
    render(
      <TopBar name="REGISTRY" fullName="REGISTRY FULL">
        <div data-xpath="slot">SLOT</div>
      </TopBar>,
    );

    // Name should be visible
    expect(screen.getByText('REGISTRY')).toBeInTheDocument();
    // Children content is rendered too
    expect(screen.getByTestId('slot')).toBeInTheDocument();
  });

  it('does not render name when fullName is missing', () => {
    render(<TopBar name="REGISTRY" />);

    // Name should not be shown because fullName is missing
    expect(screen.queryByText('REGISTRY')).toBeNull();
  });

  it('does not render name when name is missing', () => {
    render(<TopBar fullName="REGISTRY FULL" />);

    // Nothing to show for name if it's missing
    expect(screen.queryByText('REGISTRY FULL')).toBeNull();
  });

  it('renders without children when none provided', () => {
    render(<TopBar name="REGISTRY" fullName="REGISTRY FULL" />);

    // Name still shown
    expect(screen.getByText('REGISTRY')).toBeInTheDocument();
    // No slot content
    expect(screen.queryByTestId('slot')).toBeNull();
  });

  it('supports arbitrary React nodes as children', () => {
    render(
      <TopBar name="NAME" fullName="FULL NAME">
        <span data-xpath="child-span">inside</span>
      </TopBar>,
    );

    expect(screen.getByText('NAME')).toBeInTheDocument();
    expect(screen.getByTestId('child-span')).toHaveTextContent('inside');
  });
});
