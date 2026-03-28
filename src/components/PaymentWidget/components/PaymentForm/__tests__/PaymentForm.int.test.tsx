import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import PaymentForm from '../index';

const stripeStore = vi.hoisted(() => ({
  stripe: { confirmPayment: vi.fn() } as any,
  elements: {} as any,
  setStripe: (s: any) => { stripeStore.stripe = s; },
  setElements: (e: any) => { stripeStore.elements = e; },
  paymentElOnReady: undefined as any,
}));

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      form: 'form',
      payButton: 'payButton',
    }),
  };
});

vi.mock('@stripe/react-stripe-js', () => ({
  __esModule: true,
  useStripe: () => stripeStore.stripe,
  useElements: () => stripeStore.elements,
  PaymentElement: (props: any) => {
    stripeStore.paymentElOnReady = props.onReady;
    return <div data-xpath="payment-element" />;
  },
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: ({ type, className, children }: any) => (
    <button data-xpath="pay-btn" type={type} className={className}>
      {children}
    </button>
  ),
}));

describe('PaymentForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    stripeStore
      .setStripe({
        confirmPayment: vi.fn().mockResolvedValue({ error: { type: 'card_error', message: 'Card failed' } }),
      });
    stripeStore.setElements({});
    stripeStore.paymentElOnReady = undefined as any;
  });

  it('starts loading on mount and stops on PaymentElement ready; renders caption and classes', () => {
    const onLoadingChange = vi.fn();
    render(<PaymentForm onLoadingChange={onLoadingChange} buttonCaption="Pay now" />);
    expect(onLoadingChange).toHaveBeenCalledWith(true);

    stripeStore.paymentElOnReady?.();
    expect(onLoadingChange).toHaveBeenLastCalledWith(false);

    expect(screen.getByTestId('pay-btn')).toHaveTextContent('Pay now');
    expect(screen.getByTestId('pay-btn')).toHaveClass('payButton');
  });

  it('submits only when stripe/elements available; handles card_error and final loading false', async () => {
    const onLoadingChange = vi.fn();
    const onError = vi.fn();
    const onConfirm = vi.fn();

    render(
      <PaymentForm
        onLoadingChange={onLoadingChange}
        buttonCaption="Confirm"
        onError={onError}
        onConfirm={onConfirm}
      />,
    );

    const formEl = screen.getByTestId('pay-btn').closest('form')!;
    fireEvent.submit(formEl);

    expect(onLoadingChange).toHaveBeenCalledWith(true);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(stripeStore.stripe.confirmPayment).toHaveBeenCalledWith(
      expect.objectContaining({
        elements: stripeStore.elements,
        confirmParams: expect.objectContaining({ return_url: window.location.href }),
      }),
    );

    await Promise.resolve();
    expect(onError).toHaveBeenCalledWith('Card failed');

    expect(onLoadingChange).toHaveBeenLastCalledWith(false);
  });

  it('handles unexpected error type with a generic message', async () => {
    stripeStore.setStripe({
      confirmPayment: vi.fn().mockResolvedValue({ error: { type: 'unexpected', message: 'Oops' } }),
    });

    const onError = vi.fn();
    render(<PaymentForm buttonCaption="Pay" onError={onError} />);

    fireEvent.submit(screen.getByTestId('pay-btn').closest('form')!);
    await Promise.resolve();
    expect(onError).toHaveBeenCalledWith('An unexpected error occurred.');
  });

  it('early returns when stripe or elements are missing', async () => {
    const onLoadingChange = vi.fn();
    const onError = vi.fn();
    const onConfirm = vi.fn();

    stripeStore.setStripe(null);
    render(<PaymentForm
      onLoadingChange={onLoadingChange}
      buttonCaption="Pay"
      onError={onError}
      onConfirm={onConfirm}
    />);
    onLoadingChange.mockClear(); // ignore initial mount call
    fireEvent.submit(screen.getByTestId('pay-btn').closest('form')!);

    expect(onLoadingChange).not.toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  });
});
