import React, { act } from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import CountdownTimer from '../CountdownTimer';

vi.useFakeTimers();

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders initial time 10:00', () => {
    render(<CountdownTimer />);
    expect(screen.getByText('10:00')).toBeInTheDocument();
  });

  it('decrements by one second', () => {
    render(<CountdownTimer />);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('09:59')).toBeInTheDocument();
  });

  it('counts down multiple seconds', () => {
    render(<CountdownTimer initialSeconds={3} />);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('00:02')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('00:01')).toBeInTheDocument();
  });

  it('calls onExpire once when reaching 00:00', () => {
    const onExpire = vi.fn();
    render(<CountdownTimer initialSeconds={3} onExpire={onExpire} />);
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('stops at 00:00 and does not call onExpire again', () => {
    const onExpire = vi.fn();
    render(<CountdownTimer initialSeconds={2} onExpire={onExpire} />);
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('accepts optional className', () => {
    const { container } = render(<CountdownTimer className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
