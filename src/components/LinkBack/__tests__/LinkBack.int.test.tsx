import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import LinkBack from '../index';

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({
    size, leftIcon, component, onLinkClick, to, classes, children,
  }: any) => (
    <button
      data-xpath="inline-button"
      data-size={size}
      data-to={to ?? ''}
      data-has-comp={String(!!component)}
      data-class-link={classes?.link || ''}
      data-class-title={classes?.title || ''}
      onClick={onLinkClick}
    >
      <span data-xpath="left-icon">{leftIcon}</span>
      <span data-xpath="title">{children}</span>
    </button>
  ),
}));

vi.mock('#web-components/assets/icons/arrowLeft.svg?react', () => ({
  __esModule: true,
  default: ({ width, height }: any) => <i data-xpath="arrow-left" data-w={String(width)} data-h={String(height)} />,
}));

describe('LinkBack', () => {
  it('passes all props to InlineButton including classes and renders title', () => {
    const onClick = vi.fn();
    render(
      <LinkBack
        to="/return"
        component="a"
        title="Go Back"
        classNameLink="link-class"
        classNameTitle="title-class"
        onLinkClick={onClick}
      />,
    );

    const btn = screen.getByTestId('inline-button');
    expect(btn).toHaveAttribute('data-size', 'small');
    expect(btn).toHaveAttribute('data-to', '/return');
    expect(btn).toHaveAttribute('data-has-comp', 'true');
    expect(btn).toHaveAttribute('data-class-link', 'link-class');
    expect(btn).toHaveAttribute('data-class-title', 'title-class');
    expect(screen.getByTestId('title')).toHaveTextContent('Go Back');

    // Arrow icon dimensions
    const icon = screen.getByTestId('arrow-left');
    expect(icon).toHaveAttribute('data-w', '24');
    expect(icon).toHaveAttribute('data-h', '24');

    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('works without title and without to (button-like usage)', () => {
    // extra case: missing title and "to" produce empty title span and blank to attr
    const onClick = vi.fn();
    render(<LinkBack component="button" onLinkClick={onClick} />);
    const btn = screen.getByTestId('inline-button');
    expect(btn).toHaveAttribute('data-to', '');
    expect(screen.getByTestId('title').textContent).toBe('');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalled();
  });
});
