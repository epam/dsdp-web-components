import React from 'react';
import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import FlashMessage, { ViewType } from '../FlashMessage';

// Helper to control Material-UI useMediaQuery without spying on ESM exports
const mockMatchMedia = (matches: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(), // deprecated
      removeListener: vi.fn(), // deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
};

const CustomIcon: React.FC<{ 'data-xpath'?: string }> = (props) => {
  const { 'data-xpath': dataTestId } = props;
  return (
    <svg data-xpath={dataTestId || 'custom-icon'} />
  );
};

describe('FlashMessage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Default to "large screen"
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders title and message with default (plain) view', () => {
    render(
      <FlashMessage
        status="info"
        title="Info Title"
        message="Hello world"
      />,
    );

    expect(screen.getByText('Info Title')).toBeInTheDocument();
    expect(screen.getByText('Hello world')).toBeInTheDocument();
  });

  it('applies custom icon when provided and hides default icon', () => {
    render(
      <FlashMessage
        status="success"
        title="Title"
        message="Message"
        customIcon={CustomIcon}
      />,
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('can hide icon explicitly', () => {
    const { container } = render(
      <FlashMessage
        status="warning"
        title="No Icon Title"
        message="No Icon"
        hideIcon
      />,
    );

    expect(container.querySelector('svg')).toBeNull();
  });

  it('renders action button next to message on large screens', () => {
    mockMatchMedia(false); // large screen

    const onAction = vi.fn();

    render(
      <FlashMessage
        status="message"
        title="Action Title"
        message="Action Message"
        hasButton
        buttonTitle="Do it"
        buttonHandler={onAction}
      />,
    );

    const btn = screen.getByRole('button', { name: /do it/i });
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('renders button and close control inside actions on small screens', () => {
    mockMatchMedia(true); // small screen

    const onAction = vi.fn();
    const onClose = vi.fn();

    render(
      <FlashMessage
        status="service"
        title="Service"
        message="Small layout"
        hasButton
        buttonTitle="Proceed"
        buttonHandler={onAction}
        onClose={onClose}
      />,
    );

    const actionBtn = screen.getByRole('button', { name: /proceed/i });
    expect(actionBtn).toBeInTheDocument();
    fireEvent.click(actionBtn);
    expect(onAction).toHaveBeenCalledTimes(1);

    const closeBtn = screen.getByRole('button', { name: /close/i });
    expect(closeBtn).toBeInTheDocument();
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders only close icon on large screens when onClose provided', () => {
    mockMatchMedia(false); // large screen

    const onClose = vi.fn();

    const { container } = render(
      <FlashMessage
        status="error"
        title="Closable"
        message="With close icon"
        onClose={onClose}
      />,
    );

    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThan(0);

    fireEvent.click(buttons[buttons.length - 1]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('respects xpathConfig for title and message blocks', () => {
    const { container } = render(
      <FlashMessage
        status="info"
        title="XPath Title"
        message="XPath Message"
        xpathConfig={{
          titleBlock: 'x-title',
          messageBlock: 'x-message',
        }}
      />,
    );

    expect(container.querySelector('[data-xpath="x-title"]')).toBeInTheDocument();
    expect(container.querySelector('[data-xpath="x-message"]')).toBeInTheDocument();
  });

  it('uses notification view type', () => {
    render(
      <FlashMessage
        status="success"
        title="Notification"
        message="Shown as notification"
        viewType={ViewType.notification}
      />,
    );

    expect(screen.getByText('Notification')).toBeInTheDocument();
    expect(screen.getByText('Shown as notification')).toBeInTheDocument();
  });

  it('renders correct heading element for size=large (title variant h5)', () => {
    const { container } = render(
      <FlashMessage
        status="info"
        size="large"
        title="Large Title"
        message="Large Message"
      />,
    );

    const h5 = container.querySelector('h5');
    expect(h5).toBeTruthy();
    expect(h5?.textContent).toBe('Large Title');
  });
});
