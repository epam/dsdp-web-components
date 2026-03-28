import React from 'react';
import { makeStyles } from '@material-ui/core';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import DateTimePicker from '#web-components/components/FormControls/DateTimePicker';
import { FormControlError } from '#web-components/types/formControls';

import { FormI18n } from 'types/form';
import type { DateTimeComponent } from '../../types';
import styles from './CustomDatePicker.styles';

interface Props {
  value: string,
  name: string;
  onChange: (value: unknown) => void;
  component: DateTimeComponent;
  checkDateDisabled?: (date?: string) => boolean;
  error?: FormControlError;
  disabled?: boolean;
  locale: string;
  i18n: {
    t: FormI18n['t'],
  };
}

const useStyles = makeStyles(styles);

const FormioTextField: React.FC<Props> = (props: Props) => {
  const {
    value,
    name,
    onChange,
    component,
    checkDateDisabled,
    error,
    disabled,
    locale,
    i18n,
  } = props;
  useStyles();

  return (
    <DateTimePicker
      id={`${component.id}-${component.key}`}
      value={value}
      name={name}
      onChange={onChange}
      disabled={disabled}
      inputDisabled={!component.allowInput}
      format={component.format}
      placeholder={component.placeholder && i18n.t(component.placeholder)}
      tabIndex={component.tabindex}
      checkDateDisabled={checkDateDisabled}
      enableDate={component.enableDate}
      enableTime={component.enableTime}
      description={component.description && i18n.t(component.description)}
      error={error}
      locale={locale}
    />
  );
};

export default (withFormioControl(FormioTextField));
