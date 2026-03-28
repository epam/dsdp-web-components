import React, { act } from 'react';
import {
  describe, expect,
  it, vi,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import Typewriter from '../index';

// Mock timers for testing
vi.useFakeTimers();

describe('Typewriter', () => {
  it('renders and types a single string', () => {
    const { getByText } = render(<Typewriter text="Hello" />);

    // Initially, it should render empty text with the caret
    expect(getByText('|')).toBeInTheDocument();

    // After one tick, it should render the first letter
    act(() => {
      vi.advanceTimersByTime(70);
    });
    expect(getByText('H')).toBeInTheDocument();

    // After all ticks, it should render the full text
    act(() => {
      vi.advanceTimersByTime(70 * 5); // 5 characters including the one already shown
    });
    expect(getByText('Hello')).toBeInTheDocument();
  });

  it('handles array of strings', () => {
    const { getByText } = render(
      <Typewriter
        text={['First', 'Second']}
        speed={50}
        delayBetweenStrings={200}
      />,
    );

    // Type the first string
    act(() => {
      vi.advanceTimersByTime(50 * 5);
    });
    expect(getByText('First')).toBeInTheDocument();

    // Wait for the delay between strings
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Should clear the text before starting the next string
    expect(getByText('|')).toBeInTheDocument();

    // Type the second string
    act(() => {
      vi.advanceTimersByTime(50 * 6); // 6 characters in "Second"
    });
    expect(getByText('Second')).toBeInTheDocument();
  });

  it('cycles through strings infinitely when infinity prop is true', () => {
    const { getByText } = render(
      <Typewriter
        text={['First', 'Second']}
        speed={50}
        delayBetweenStrings={200}
        infinity
      />,
    );

    // Type the first string
    act(() => {
      vi.advanceTimersByTime(50 * 5); // 5 characters in "First"
    });
    expect(getByText('First')).toBeInTheDocument();

    // Wait for the delay between strings
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Should clear the text before starting the next string
    expect(getByText('|')).toBeInTheDocument();

    // Type the second string
    act(() => {
      vi.advanceTimersByTime(50 * 6); // 6 characters in "Second"
    });
    expect(getByText('Second')).toBeInTheDocument();

    // Wait for the delay between strings
    act(() => {
      vi.advanceTimersByTime(250);
    });

    // Should clear the text before starting the first string again
    expect(getByText('|')).toBeInTheDocument();

    // Type the first string again (testing the infinity loop)
    act(() => {
      vi.advanceTimersByTime(50 * 5); // 5 characters in "First"
    });
    expect(getByText('First')).toBeInTheDocument();
  });

  it('cleans up timeout on unmount', () => {
    const { unmount } = render(<Typewriter text="Hello" />);

    // Spy on clearTimeout
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    unmount();

    // Ensure no memory leaks by checking if timeouts are cleared
    expect(clearTimeoutSpy).toHaveBeenCalled();

    clearTimeoutSpy.mockRestore();
  });
});
