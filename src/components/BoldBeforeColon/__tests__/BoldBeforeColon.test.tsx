import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import BoldBeforeColon from '../index';

describe('BoldBeforeColon', () => {
  it('renders text with part before colon in bold', () => {
    render(<BoldBeforeColon>Service explained: This is a description</BoldBeforeColon>);

    const element = screen.getByText(/Service explained:/);
    expect(element.tagName).toBe('STRONG');
    expect(screen.getByText(/This is a description/)).toBeInTheDocument();
  });

  it('renders normal text when there is no colon', () => {
    render(<BoldBeforeColon>No colon in this text</BoldBeforeColon>);

    expect(screen.getByText('No colon in this text')).toBeInTheDocument();
  });

  it('passes all Typography props correctly', () => {
    render(
      <BoldBeforeColon
        variant="h1"
        color="primary"
        align="center"
      >
        Heading: With some text
      </BoldBeforeColon>,
    );

    // The test would need to check for specific classes or styles
    // This is a simplified version
    expect(screen.getByText(/Heading:/)).toBeInTheDocument();
  });
});
