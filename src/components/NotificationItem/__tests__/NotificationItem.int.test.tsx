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
      label: 'label',
      messageWrapper: 'messageWrapper',
      messageWrapperClosed: 'messageWrapperClosed',
      message: 'message',
      btnWrapper: 'btnWrapper',
      iconActive: 'iconActive',
    }),
  };
});

vi.mock('@material-ui/icons/ArrowDropDown', () => ({
  __esModule: true,
  default: ({ className }: any) => <i data-xpath="arrow" className={className} />,
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/InlineButton', () => ({
  __esModule: true,
  default: ({
    onLinkClick, rightIcon, children, size,
  }: any) => (
    <button data-xpath="inline-btn" data-size={size} onClick={onLinkClick}>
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

  it('renders formatted date; label, subject and message; toggles open/close', () => {
    const onOpen = vi.fn();
    const { container } = render(
      <NotificationItem notification={baseNotification} onOpen={onOpen} localization={localization} />,
    );

    // Date formatted and label shown for new notifications
    expect(screen.getAllByTestId('typography')[0]).toHaveTextContent(`FMT:${baseNotification.createdAt}`);
    const label = container.querySelector('.label') as HTMLElement;
    expect(label).not.toBeNull();
    expect(label.textContent).toBe(localization.newOne);

    // Subject and message
    expect(screen.getByText('Subject')).toBeInTheDocument();
    const msgNode = container.querySelector('.message') as HTMLElement;
    expect(msgNode).not.toBeNull();
    expect(msgNode).toHaveTextContent('Message body');

    // Initially closed: closed class present, arrow not active, button shows "Show"
    const wrapper = container.querySelector('.messageWrapper') as HTMLElement;
    expect(wrapper.className).toContain('messageWrapperClosed');
    expect(screen.getByTestId('arrow').className).not.toContain('iconActive');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Show');

    // Click to open: onOpen called once, arrow gains active class, closed removed, button shows "Hide"
    fireEvent.click(screen.getByTestId('inline-btn'));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.messageWrapper')!.className).not.toContain('messageWrapperClosed');
    expect(screen.getByTestId('arrow').className).toContain('iconActive');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Hide');

    // Click to close: onOpen not called again
    fireEvent.click(screen.getByTestId('inline-btn'));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.messageWrapper')!.className).toContain('messageWrapperClosed');
    expect(screen.getByTestId('arrow').className).not.toContain('iconActive');
    expect(screen.getByTestId('btn-text')).toHaveTextContent('Show');

    // Right icon rendered inside button
    expect(screen.getByTestId('btn-right-icon')).toBeInTheDocument();
  });

  it('hides NEW label when acknowledged', () => {
    // extra case: acknowledged notification should not show "NEW" label
    const onOpen = vi.fn();
    const notif = { ...baseNotification, isAcknowledged: true };
    const { container } = render(
      <NotificationItem notification={notif} onOpen={onOpen} localization={localization} />,
    );

    expect(container.querySelector('.label')).toBeNull();
  });
});
