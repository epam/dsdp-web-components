import React from 'react';
import {
  describe, it, expect,
} from 'vitest';
import { render, waitFor } from '#shared/utils/testUtils';
import useTimer from '../index';

describe('useTimer', () => {
  function MockComponent({ timeout }: { timeout: number }) {
    const { time } = useTimer(timeout, 'ua');
    return (
      <div>{ time }</div>
    );
  }

  describe('timeout render', () => {
    it('should render correct initial time', () => {
      const wrapper = render(<MockComponent timeout={2} />);
      expect(wrapper.getByText('2')).toBeInTheDocument();
    });

    it('should count down correctly', async () => {
      const wrapper = render(<MockComponent timeout={3} />);

      await waitFor(() => {
        expect(wrapper.getByText('1')).toBeInTheDocument();
      }, { timeout: 2500 });
    });
  });
});
