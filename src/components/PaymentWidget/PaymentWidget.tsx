import React, { useMemo, useRef } from 'react';
import { StripeElementsOptions, loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import PaymentForm from './components/PaymentForm';

export type PaymentWidgetProps = {
  clientSecret: string;
  stripePublishableKey: string;
  onLoadingChange?: (state: boolean) => void;
  buttonCaption: string;
  onError?: (message: string) => void;
  onConfirm?: () => void;
};

export default function PaymentWidget({
  clientSecret,
  stripePublishableKey,
  onLoadingChange,
  buttonCaption,
  onError,
  onConfirm,
}: PaymentWidgetProps) {
  const stripeOptions = useMemo<StripeElementsOptions>(() => ({ clientSecret }), [clientSecret]);
  const stripePromiseRef = useRef(loadStripe(stripePublishableKey));

  return (
    <Elements stripe={stripePromiseRef.current} options={stripeOptions}>
      <PaymentForm
        onLoadingChange={onLoadingChange}
        buttonCaption={buttonCaption}
        onError={onError}
        onConfirm={onConfirm}
      />
    </Elements>
  );
}
