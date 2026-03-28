import { describe, expect, it } from 'vitest';
import React from 'react';
import { render, waitFor } from '#shared/utils/testUtils';
import QrCode from '../QrCode';

describe('QrCode component', () => {
  it('should render without crashing', () => {
    const { container } = render(<QrCode data="https://example.com" />);
    const qrCodeElement = container.querySelector('[class*="QrCode-root"]');
    expect(qrCodeElement).toBeInTheDocument();
  });

  it('should generate QR code SVG', async () => {
    const { container } = render(<QrCode data="https://example.com" />);

    await waitFor(() => {
      const svgElement = container.querySelector('svg');
      expect(svgElement).toBeInTheDocument();
    });
  });
});
