import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import IconContainer from '../IconContainer';

vi.mock('../IconContainer.styles', () => ({ default: () => ({ root: {} }) }));

describe('IconContainer', () => {
  it('wraps children in a styled span for the filled variant', () => {
    const { container } = render(
      <IconContainer variant="filled" className="wrap">
        <i data-xpath="child-icon" />
      </IconContainer>,
    );
    const span = container.querySelector('span.wrap');
    expect(span).toBeInTheDocument();
    expect(screen.getByTestId('child-icon')).toBeInTheDocument();
  });

  it('returns bare children without a variant', () => {
    const { container } = render(
      <IconContainer>
        <i data-xpath="child-icon" />
      </IconContainer>,
    );
    expect(container.querySelector('span')).not.toBeInTheDocument();
    expect(screen.getByTestId('child-icon')).toBeInTheDocument();
  });
});
