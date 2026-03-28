import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { loadStripe } from '@stripe/stripe-js';
import { render } from '#shared/utils/testUtils';

import PaymentWidget from '../index';

const hoisted = vi.hoisted(() => ({
  elements: { current: undefined as any },
  paymentForm: { current: undefined as any },
}));

vi.mock('@stripe/stripe-js', () => {
  return {
    __esModule: true,
    loadStripe: vi.fn((key: string) => ({ mockStripe: true, key })),
  };
});

vi.mock('@stripe/react-stripe-js', () => ({
  __esModule: true,
  Elements: (props: any) => {
    hoisted.elements.current = props;
    return <div data-xpath="elements">{props.children}</div>;
  },
}));

vi.mock('../components/PaymentForm', () => ({
  __esModule: true,
  default: (props: any) => {
    hoisted.paymentForm.current = props;
    return (
      <div
        data-xpath="payment-form"
        data-caption={props.buttonCaption}
        data-has-loading={String(!!props.onLoadingChange)}
        data-has-error={String(!!props.onError)}
        data-has-confirm={String(!!props.onConfirm)}
      />
    );
  },
}));

describe('PaymentWidget', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.elements.current = undefined;
    hoisted.paymentForm.current = undefined;
  });

  it('passes stripe Promise/ref from loadStripe and clientSecret options to Elements', () => {
    const onLoadingChange = vi.fn();
    const onError = vi.fn();
    const onConfirm = vi.fn();

    render(
      <PaymentWidget
        clientSecret="cs_test_123"
        stripePublishableKey="pk_live_abc"
        onLoadingChange={onLoadingChange}
        buttonCaption="Pay now"
        onError={onError}
        onConfirm={onConfirm}
      />,
    );

    expect(loadStripe).toHaveBeenCalledWith('pk_live_abc');
    const elementsProps = hoisted.elements.current;
    expect(elementsProps).toBeDefined();
    expect(elementsProps.options.clientSecret).toBe('cs_test_123');
    expect(elementsProps.stripe).toEqual({ mockStripe: true, key: 'pk_live_abc' });

    const pfProps = hoisted.paymentForm.current;
    expect(pfProps.buttonCaption).toBe('Pay now');
    expect(pfProps.onLoadingChange).toBe(onLoadingChange);
    expect(pfProps.onError).toBe(onError);
    expect(pfProps.onConfirm).toBe(onConfirm);
  });

  it('updates clientSecret on re-render but does not reload stripe instance', () => {
    const { rerender } = render(
      <PaymentWidget
        clientSecret="cs_1"
        stripePublishableKey="pk_1"
        buttonCaption="Pay"
      />,
    );
    const firstStripe = hoisted.elements.current.stripe;
    const callsBefore = (loadStripe as unknown as vi.Mock).mock.calls.length;

    // rerender with new clientSecret and different publishable key
    rerender(
      <PaymentWidget
        clientSecret="cs_2"
        stripePublishableKey="pk_2"
        buttonCaption="Pay"
      />,
    );

    expect(vi.mocked(loadStripe).mock.calls.length).toBe(callsBefore + 1);
    expect(hoisted.elements.current.stripe).toBe(firstStripe);
    expect(hoisted.elements.current.options.clientSecret).toBe('cs_2');
  });
});
