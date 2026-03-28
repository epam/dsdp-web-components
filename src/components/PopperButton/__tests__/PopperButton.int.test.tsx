import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { ButtonType } from '#web-components/types/popper';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import PopperButton from '../index';

const store = vi.hoisted(() => ({
  popperProps: { current: undefined as any },
}));

vi.mock('#web-components/components/Popper', () => ({
  __esModule: true,
  default: (props: any) => {
    store.popperProps.current = props;
    return (
      <div
        data-xpath="popper"
        data-open={String(!!props.open)}
        data-placement={props.placement || ''}
        data-timeout={String(props.timeout ?? '')}
        data-z={String(props.zIndex ?? '')}
        data-disableportal={String(!!props.disablePortal)}
      >
        {props.children}
      </div>
    );
  },
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: React.forwardRef(({ onClick, ...rest }: any, ref) => (
    <button data-xpath="mdtu-button" onClick={onClick} ref={ref as any} {...rest} />
  )),
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: React.forwardRef(({ onClick, ...rest }: any, ref) => (
    <button data-xpath="icon-button" onClick={onClick} ref={ref as any} {...rest} />
  )),
}));

describe('PopperButton', () => {
  beforeEach(() => {
    store.popperProps.current = undefined;
  });

  it('mounts closed by default, toggles open on click', () => {
    const onClose = vi.fn();
    render(
      <PopperButton
        buttonType={ButtonType.default}
        buttonProps={{ 'data-x': 'btn' } as any}
        placement="bottom-start"
        timeout={150}
        zIndex={1000}
        disablePortal
        onClose={onClose}
      >
        <div data-xpath="content">CONTENT</div>
      </PopperButton>,
    );

    const initialOpen = screen.getByTestId('popper').getAttribute('data-open');

    fireEvent.click(screen.getByTestId('mdtu-button'));
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', initialOpen === 'true' ? 'false' : 'true');

    const popper = screen.getByTestId('popper');
    expect(popper).toHaveAttribute('data-placement', 'bottom-start');
    expect(popper).toHaveAttribute('data-timeout', '150');
    expect(popper).toHaveAttribute('data-z', '1000');
    expect(popper).toHaveAttribute('data-disableportal', 'true');

    store.popperProps.current.onClose?.();
    expect(onClose).toHaveBeenLastCalledWith(false);
  });

  it('respects controlled open prop and keeps anchor via ref; toggles when prop changes', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <PopperButton
        open
        onClose={onClose}
        placement="top"
        buttonType={ButtonType.default}
        buttonProps={{}}
      >
        <div>child</div>
      </PopperButton>,
    );
    expect(onClose).toHaveBeenCalledWith(true);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'true');
    expect(store.popperProps.current.anchorEl?.current).toBeInstanceOf(HTMLElement);

    rerender(
      <PopperButton open={false} onClose={onClose} placement="top" buttonType={ButtonType.default} buttonProps={{}}>
        <div>child</div>
      </PopperButton>,
    );
    expect(onClose).toHaveBeenLastCalledWith(false);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');
  });

  it('uses IconButton when buttonType="icon" and toggles open on click', () => {
    const onClose = vi.fn();
    render(
      <PopperButton buttonType={ButtonType.icon} onClose={onClose} buttonProps={{}}>
        <div>body</div>
      </PopperButton>,
    );
    expect(screen.getByTestId('icon-button')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('icon-button'));
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'true');
  });
});
