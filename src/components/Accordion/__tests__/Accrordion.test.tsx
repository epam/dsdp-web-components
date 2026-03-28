/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import Accordion from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    Box: ({
      className, onClick, children, ...rest
    }: any) => (
      <button data-xpath="box" data-class={className || ''} onClick={onClick} {...rest}>
        {children}
      </button>
    ),
    Collapse: ({ in: open, classes, children }: any) => (open ? (
      <div data-xpath="collapse" data-wrapper-class={classes?.wrapper || ''}>
        {children}
      </div>
    ) : null),
    makeStyles: () => () => ({
      label: 'label',
      fullWidth: 'fullWidth',
      icon: 'icon',
      iconActive: 'iconActive',
      content: 'content',
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, children }: any) => (
    <span data-xpath="typography" data-variant={variant}>
      {children}
    </span>
  ),
}));

describe('Accordion', () => {
  it('renders label (default h7), closed by default, toggles open on click', () => {
    const { container } = render(
      <Accordion label="Test Accordion" expanded={false}>
        <div>Accordion Content</div>
      </Accordion>,
    );

    expect(screen.getByTestId('typography')).toHaveAttribute('data-variant', 'h7');
    expect(screen.queryByTestId('collapse')).toBeNull();

    const header = screen.getAllByTestId('box')[0];
    fireEvent.click(header);
    expect(screen.getByTestId('collapse')).toBeInTheDocument();
    expect(screen.getByText('Accordion Content')).toBeInTheDocument();

    const icon = container.querySelector('.icon') as HTMLElement;
    expect(icon).not.toBeNull();
    expect(icon.className).toContain('iconActive');

    fireEvent.click(header);
    expect(screen.queryByTestId('collapse')).toBeNull();
  });

  it('respects expanded initial state and fullWidth styles', () => {
    render(
      <Accordion label="Open" expanded fullWidth>
        <div>Body</div>
      </Accordion>,
    );
    expect(screen.getByTestId('collapse')).toBeInTheDocument();
    const header = screen.getAllByTestId('box')[0];
    expect(header.getAttribute('data-class')).toContain('fullWidth');
  });

  it('applies custom labelVariant and dataXpath to root', () => {
    const { container } = render(
      <Accordion label="Var" labelVariant="h5" dataXpath="acc.path">
        <div>Body</div>
      </Accordion>,
    );
    expect(screen.getByTestId('typography')).toHaveAttribute('data-variant', 'h5');
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-xpath', 'acc.path');
  });

  it('supports React element as label', () => {
    // extra case: label is a React node
    render(
      <Accordion label={<span data-xpath="lbl">Node</span>} expanded>
        <div>Body</div>
      </Accordion>,
    );
    expect(screen.getByTestId('lbl')).toHaveTextContent('Node');
    expect(screen.getByTestId('collapse')).toBeInTheDocument();
  });
});
