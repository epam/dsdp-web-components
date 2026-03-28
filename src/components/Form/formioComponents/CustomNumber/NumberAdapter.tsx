import React from 'react';
import { makeStyles } from '@material-ui/core';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import Input from '#web-components/components/FormControls/Input';
import { FormControlError } from '#web-components/types/formControls';

import { FormI18n } from 'types/form';
import type { NumberComponent } from '../../types';
import styles from './CustomNumber.styles';

interface Props {
  value: string | number,
  error?: FormControlError;
  name: string;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  component: NumberComponent;
  disabled?: boolean;
  i18n: {
    t: FormI18n['t']
  }
}

const useStyles = makeStyles(styles);

const FormioNumber: React.FC<Props> = (props: Props) => {
  const {
    value,
    name,
    onChange,
    onBlur,
    component,
    error,
    disabled,
    i18n,
  } = props;
  useStyles();

  return (
    <Input
      withNumberFormat
      id={`${component.id}-${component.key}`}
      value={typeof value === 'number' ? value : ''}
      name={name}
      onChange={onChange}
      onBlur={onBlur}
      disabled={disabled}
      placeholder={component.placeholder ? i18n.t(component.placeholder) : component.placeholder}
      prefix={component.prefix}
      suffix={component.suffix}
      tabIndex={component.tabindex}
      type={component.mask ? 'password' : undefined}
      requireDecimal={component.requireDecimal}
      decimalLimit={component.decimalLimit}
      delimiter={component.delimiter}
      error={error}
      description={component.description ? i18n.t(component.description) : component.description}
      autoComplete={component.autocomplete}
    />
  );
};

export default (withFormioControl(FormioNumber));
