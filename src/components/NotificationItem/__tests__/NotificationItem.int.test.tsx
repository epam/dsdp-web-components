import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import NotificationItem from '../NotificationItem';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      titleWrapper: 'titleWrapper',
      dateTime: 'dateTime',
      label: 'label',
      categoryLabel: 'categoryLabel',
      statusLabel: 'statusLabel',
      statusCompleted: 'statusCompleted',
      statusPending: 'statusPending',
      statusIcon: 'statusIcon',
      messageWrapper: 'messageWrapper',
      messageWrapperClosed: 'messageWrapperClosed',
      message: 'message',
      actionsWrapper: 'actionsWrapper',
      btnWrapper: 'btnWrapper',
      iconActive: 'iconActive',
    }),
  };
});

vi.mock('@material-ui/icons/ArrowDropDown', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="arrow" className={className} />,
}));

vi.mock('@phosphor-icons/react', () => ({
  CheckIcon: () => <i data-xpath="check-icon" />,
  HourglassLowIcon: () => <i data-xpath="hourglass-icon" />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, children, component,
  }: any) => {
    const Tag = component ?? 'span';
    return (
      <Tag data-xpath="typography" data-variant={variant} className={className}>
        {children}
      </Tag>
    );
  },
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({
    onLinkClick, rightIcon, leftIcon, children, size,
  }: any) => (
    <button data-xpath="inline-btn" data-size={size} onClick={onLinkClick}>
      <span data-xpath="btn-left-icon">{leftIcon}</span>
      <span data-xpath="btn-right-icon">{rightIcon}</span>
      <span data-xpath="btn-text">{children}</span>
    </button>
  ),
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  formatUTCDateTime: (d: string) => `FMT:${d}`,
}));

const baseNotification = {
  id: '1',
  isAcknowledged: false,
  subject: 'Subject',
  message: 'Message body',
  createdAt: '2025-01-01T00:00:00.000Z',
  type: 'text' as const,
  category: 'Service',
  status: null as null,
  data: null,
};

const localization = {
  newOne: 'NEW',
  hide: 'Hide',
  show: 'Show',
};

describe('NotificationItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders formatted date, subject and message; toggles open/close', () => {
    const onOpen = vi.fn();
    const { container } = render(
      <NotificationItem notification={baseNotification} onOpen={onOpen} localization={localization} />,
    );

    expect(screen.getAllByTestId('typography')[0]).toHaveTextContent(`FMT:${baseNotification.createdAt}`);

    const label = container.querySelector('.label') as HTMLElement;
    expect(label).not.toBeNull();
    expect(label.textContent).toBe(localization.newOne);

    expect(screen.getByText('Subject')).toBeInTheDocument();
    const msgNode = container.querySelector('.message') as HTMLElement;
    expect(msgNode).not.toBeNull();
    expect(msgNode).toHaveTextContent('Message body');

    // Initially closed
    const wrapper = container.querySelector('.messageWrapper') as HTMLElement;
    expect(wrapper.className).toContain('messageWrapperClosed');
    expect(screen.getByTestId('arrow').className).not.toContain('iconActive');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Show');

    // Click to open
    fireEvent.click(screen.getByTestId('inline-btn'));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.messageWrapper')!.className).not.toContain('messageWrapperClosed');
    expect(screen.getByTestId('arrow').className).toContain('iconActive');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Hide');

    // Click to close: onOpen not called again
    fireEvent.click(screen.getByTestId('inline-btn'));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.messageWrapper')!.className).toContain('messageWrapperClosed');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Show');

    expect(screen.getByTestId('btn-right-icon')).toBeInTheDocument();
  });

  it('hides NEW label when acknowledged', () => {
    const notif = { ...baseNotification, isAcknowledged: true };
    const { container } = render(
      <NotificationItem notification={notif} onOpen={vi.fn()} localization={localization} />,
    );
    expect(container.querySelector('.label')).toBeNull();
  });

  it('calls renderMessage with message text and renders its output', () => {
    const renderMessage = vi.fn((msg: string) => <div data-xpath="md-content">{msg}</div>);
    render(
      <NotificationItem
        notification={baseNotification}
        onOpen={vi.fn()}
        localization={localization}
        renderMessage={renderMessage}
      />,
    );
    expect(renderMessage).toHaveBeenCalledWith(baseNotification.message);
    expect(screen.getByTestId('md-content')).toBeInTheDocument();
  });

  it('shows Completed badge with CheckIcon when status is Completed', () => {
    const notif = { ...baseNotification, status: 'Completed' as const };
    const { container } = render(
      <NotificationItem notification={notif} onOpen={vi.fn()} localization={localization} />,
    );
    expect(container.querySelector('.statusCompleted')).not.toBeNull();
    expect(screen.getByTestId('check-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('hourglass-icon')).toBeNull();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('shows Pending badge with HourglassLowIcon when status is Pending', () => {
    const notif = { ...baseNotification, status: 'Pending' as const };
    const { container } = render(
      <NotificationItem notification={notif} onOpen={vi.fn()} localization={localization} />,
    );
    expect(container.querySelector('.statusPending')).not.toBeNull();
    expect(screen.getByTestId('hourglass-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('check-icon')).toBeNull();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('does not render status badge when status is null', () => {
    const { container } = render(
      <NotificationItem notification={baseNotification} onOpen={vi.fn()} localization={localization} />,
    );
    expect(container.querySelector('.statusLabel')).toBeNull();
    expect(screen.queryByTestId('check-icon')).toBeNull();
    expect(screen.queryByTestId('hourglass-icon')).toBeNull();
  });

  it('uses custom formatDateTime when provided', () => {
    const formatDateTime = vi.fn((d: string) => `CUSTOM:${d}`);
    render(
      <NotificationItem
        notification={baseNotification}
        onOpen={vi.fn()}
        localization={localization}
        formatDateTime={formatDateTime}
      />,
    );
    expect(formatDateTime).toHaveBeenCalledWith(baseNotification.createdAt);
    expect(screen.getAllByTestId('typography')[0]).toHaveTextContent(`CUSTOM:${baseNotification.createdAt}`);
  });

  it('does not render actionsWrapper when actions is not provided', () => {
    const { container } = render(
      <NotificationItem notification={baseNotification} onOpen={vi.fn()} localization={localization} />,
    );
    expect(container.querySelector('.actionsWrapper')).toBeNull();
  });

  it('renders actions inside the message wrapper, after the message', () => {
    const { container } = render(
      <NotificationItem
        notification={baseNotification}
        onOpen={vi.fn()}
        localization={localization}
        actions={<button data-xpath="notification-action">Action</button>}
      />,
    );

    const messageWrapper = container.querySelector('.messageWrapper') as HTMLElement;
    const actionsWrapper = messageWrapper.querySelector('.actionsWrapper');
    expect(actionsWrapper).not.toBeNull();
    expect(screen.getByTestId('notification-action')).toBeInTheDocument();

    expect(messageWrapper.lastElementChild).toBe(actionsWrapper);
  });
});
