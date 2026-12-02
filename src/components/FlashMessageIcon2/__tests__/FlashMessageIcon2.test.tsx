import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '#shared/utils/testUtils';
import FlashMessageIcon2 from '../FlashMessageIcon2';

describe('FlashMessageIcon2', () => {
  it.each(['info', 'error', 'warning', 'success', 'service', 'message'] as const)(
    'renders an icon for the %s status',
    (status) => {
      const { container } = render(<FlashMessageIcon2 status={status} className="my-icon" />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    },
  );

  it('renders nothing for an unknown status', () => {
    const { container } = render(<FlashMessageIcon2 status={'unknown' as never} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the custom icon when provided', () => {
    const CustomIcon = ({ size, className }: { size: number; className?: string }) => (
      <i data-xpath="custom-icon" data-size={size} className={className} />
    );
    const { getByTestId } = render(<FlashMessageIcon2 status="info" customIcon={CustomIcon} className="custom" />);
    const icon = getByTestId('custom-icon');
    expect(icon).toHaveAttribute('data-size', '24');
    expect(icon).toHaveClass('custom');
  });
});
