import React, { useCallback, useEffect } from 'react';
import {
  PaymentElement, useElements, useStripe,
} from '@stripe/react-stripe-js';
import { Box, makeStyles } from '@material-ui/core';
import Button from '#web-components/components/Button';
import styles from './PaymentForm.styles';

export type PaymentFormProps = {
  onLoadingChange?: (state: boolean) => void;
  buttonCaption: string;
  onError?: (message: string) => void;
  onConfirm?: () => void;
};

const useStyles = makeStyles(styles, { name: 'PaymentForm' });

export default function PaymentForm({
  onLoadingChange,
  buttonCaption,
  onError,
  onConfirm,
}: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const classes = useStyles();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    onLoadingChange?.(true);
    onConfirm?.();

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
      },
    });

    if (error.type === 'card_error' || error.type === 'validation_error') {
      onError?.(error.message || '');
    } else {
      onError?.('An unexpected error occurred.');
    }

    onLoadingChange?.(false);
  };

  const handleReady = useCallback(() => onLoadingChange?.(false), [onLoadingChange]);

  useEffect(() => {
    onLoadingChange?.(true);
  }, [onLoadingChange]);
  return (
    <Box className={classes.root}>
      <form id="payment-form" onSubmit={handleSubmit} className={classes.form}>
        <PaymentElement onReady={handleReady} />
        <Button className={classes.payButton} type="submit">{buttonCaption}</Button>
      </form>
    </Box>
  );
}
