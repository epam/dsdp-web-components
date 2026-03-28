import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import TabPanel from '../index';

describe('TabPanel', () => {
  it('renders visible with proper attributes when active', () => {
    render(
      <TabPanel title="T" code="c" index={1} activeIndex={1} data-xpath="panel-active">
        Content
      </TabPanel>,
    );

    const panel = screen.getByTestId('panel-active');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveAttribute('id', 'tabpanel-1');
    expect(panel).toHaveAttribute('aria-label', 'tab-1');
    expect(panel).not.toHaveAttribute('hidden');
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('is hidden and does not render children when inactive', () => {
    render(
      <TabPanel title="T" code="c" index={0} activeIndex={1} data-xpath="panel-hidden">
        Hidden content
      </TabPanel>,
    );

    const panel = screen.getByTestId('panel-hidden');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveAttribute('hidden');
    expect(screen.queryByText('Hidden content')).toBeNull();
  });

  it('forwards additional props to the root element', () => {
    render(
      <TabPanel title="T" code="c" index={2} activeIndex={2} className="custom" data-xpath="custom-panel" data-qa="qa">
        Q
      </TabPanel>,
    );

    const panel = screen.getByTestId('custom-panel');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveClass('custom');
    expect(panel).toHaveAttribute('data-qa', 'qa');
    expect(panel).not.toHaveAttribute('hidden');
    expect(screen.getByText('Q')).toBeInTheDocument();
  });

  it('is visible by default when index and activeIndex are not provided', () => {
    render(
      <TabPanel title="T" code="c" data-xpath="panel-default">Default</TabPanel>,
    );

    const panel = screen.getByTestId('panel-default');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).not.toHaveAttribute('hidden');
    expect(screen.getByText('Default')).toBeInTheDocument();
  });
});
