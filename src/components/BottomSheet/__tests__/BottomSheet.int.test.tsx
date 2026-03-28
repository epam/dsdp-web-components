/* eslint-disable react/destructuring-assignment */
import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import BottomSheet from '../BottomSheet';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({ root: 'root' }),
  };
});

const hoisted = vi.hoisted(() => ({
  store: { props: undefined as any },
}));

vi.mock('react-spring-bottom-sheet', () => ({
  __esModule: true,
  BottomSheet: (props: any) => {
    hoisted.store.props = props;
    return (
      <div data-xpath="rsbs" data-open={String(props.open)} className={props.className}>
        {props.children}
      </div>
    );
  },
}));

describe('BottomSheet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.store.props = undefined;
  });

  it('renders SpringBottomSheet with open=true, root class and children, onDismiss toggles to false', () => {
    const onToggleDrawer = vi.fn();
    render(
      <BottomSheet open onToggleDrawer={onToggleDrawer}>
        <div data-xpath="child">content</div>
      </BottomSheet>,
    );

    const wrapper = screen.getByTestId('rsbs');
    expect(wrapper).toHaveAttribute('data-open', 'true');
    expect(wrapper.className).toContain('root');
    expect(screen.getByTestId('child')).toHaveTextContent('content');

    // simulate dismiss
    hoisted.store.props.onDismiss();
    expect(onToggleDrawer).toHaveBeenCalledWith(false);
  });

  it('computes snapPoints as [min(half, minHeight), maxHeight - 72]', () => {
    render(<BottomSheet open={false} onToggleDrawer={vi.fn()} />);
    const snap = hoisted.store.props.snapPoints;

    const points = snap({ maxHeight: 800, minHeight: 300 });
    expect(points).toEqual([300, 728]);

    const points2 = snap({ maxHeight: 500, minHeight: 300 });
    expect(points2).toEqual([250, 428]);
  });

  it('does not crash on dismiss when onToggleDrawer is not provided', () => {
    render(
      <BottomSheet open>
        <div data-xpath="child">content</div>
      </BottomSheet>,
    );

    expect(() => hoisted.store.props.onDismiss()).not.toThrow();
  });

  it('passes custom className alongside root class', () => {
    render(
      <BottomSheet open className="my-custom-class">
        <div>content</div>
      </BottomSheet>,
    );

    const wrapper = screen.getByTestId('rsbs');
    expect(wrapper.className).toContain('root');
    expect(wrapper.className).toContain('my-custom-class');
  });

  it('wraps children in a div that can receive a ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <BottomSheet open ref={ref}>
        <span data-xpath="inner">inside</span>
      </BottomSheet>,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toContainElement(screen.getByTestId('inner'));
  });
});
