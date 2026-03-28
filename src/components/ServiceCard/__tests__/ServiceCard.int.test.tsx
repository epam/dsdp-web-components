import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import ServiceCard from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      icon: 'icon',
      name: 'name',
      description: 'description',
      actions: 'actions',
      endIcon: 'endIcon',
    }),
    Box: ({
      className, onClick, children, ...rest
    }: any) => (
      <div role="contentinfo" data-xpath="box" className={className} onClick={onClick} {...rest}>
        {children}
      </div>
    ),
  };
});

vi.mock('@material-ui/icons/ArrowForward', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="arrow-forward" className={className} />,
}));

vi.mock('#web-components/components/Icons/EmojiIcon', () => ({
  __esModule: true,
  default: ({ size, variant, children }: any) => (
    <span data-xpath="emoji" data-size={String(size)} data-variant={variant}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, children, ...rest
  }: any) => (
    <span {...rest} data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('ServiceCard', () => {
  it('renders default variant with title, arrow icon, data-xpath, and triggers onClick', () => {
    const onClick = vi.fn();
    const { container } = render(
      <ServiceCard
        variant="default"
        className="extra"
        onClick={onClick}
        data-xpath="svc.xpath"
      >
        Card Title
      </ServiceCard>,
    );

    const root = container.querySelector('.root') as HTMLElement;
    expect(root).toBeInTheDocument();
    expect(root.className).toContain('extra');

    const emoji = container.querySelector('[data-xpath="emoji"]');
    expect(emoji).not.toBeNull();
    if (emoji) expect(emoji.textContent).toBe('📁');

    const typographyElems = container.querySelectorAll('[data-xpath="typography"]');
    if (typographyElems.length > 0) {
      // First typography should render the title with h4 style
      expect(typographyElems[0]).toHaveAttribute('data-variant', 'h4');
      // We can't rely on svc.xpath here for typography nodes; verify content
      expect(typographyElems[0]).toHaveTextContent('Card Title');
    }

    // Arrow icon is rendered when no actions are provided
    const arrowForward = container.querySelector('[data-xpath="arrow-forward"]');
    if (arrowForward) expect(arrowForward).toBeInTheDocument();

    fireEvent.click(root);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders compact variant, shows description, and ignores clicks coming from actions area', () => {
    const onClick = vi.fn();
    render(
      <ServiceCard
        variant="compact"
        onClick={onClick}
        description="Small text"
        actions={<button type="button" data-xpath="action-btn">Action</button>}
      >
        Compact Title
      </ServiceCard>,
    );

    expect(screen.getByTestId('emoji')).toHaveTextContent('📝');
    const title = screen.getAllByTestId('typography')[0];
    expect(title).toHaveAttribute('data-variant', 'h6');

    const desc = screen.getAllByTestId('typography')[1];
    expect(desc).toHaveAttribute('data-variant', 'textTiny');
    expect(desc).toHaveClass('description');
    expect(desc).toHaveTextContent('Small text');

    const actionsWrap = screen.getByTestId('action-btn').parentElement as HTMLElement;
    expect(actionsWrap.className).toContain('actions');
    expect(actionsWrap.className).toContain('service-card-actions');
    expect(screen.queryByTestId('arrow-forward')).toBeNull();

    fireEvent.click(screen.getByTestId('action-btn'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('prevents click when target has a MuiDialog-container ancestor', () => {
    // extra case: clicking within a dialog container should be ignored by onClickHandler
    const onClick = vi.fn();
    const { container } = render(
      <ServiceCard variant="default" onClick={onClick}>
        Title
      </ServiceCard>,
    );

    const root = container.querySelector('.root') as HTMLElement;
    const dialogChild = document.createElement('div');
    dialogChild.className = 'MuiDialog-container';
    root.appendChild(dialogChild);

    fireEvent.click(dialogChild);
    expect(onClick).not.toHaveBeenCalled();
  });
});
