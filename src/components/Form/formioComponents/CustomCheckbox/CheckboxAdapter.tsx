import React from 'react';
import { makeStyles } from '@material-ui/core';
import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import Checkbox from '#web-components/components/FormControls/Checkbox';
import { FormControlError } from '#web-components/types/formControls';
import { FormI18n } from 'types/form';
import type { FormComponent } from '../../types';
import styles from './CustomCheckbox.styles';
import Tooltip from './Tooltip';

interface Props {
  value: boolean;
  name: string;
  onChange: (value: unknown) => void;
  component: FormComponent;
  error?: FormControlError;
  disabled?: boolean;
  i18n: {
    t: FormI18n['t'],
  };
}

const useStyles = makeStyles(styles);

const FormioCheckbox: React.FC<Props> = (props: Props) => {
  const {
    value,
    onChange,
    component,
    name,
    error,
    disabled,
    i18n,
  } = props;
  useStyles();

  return (
    <Checkbox
      id={component.key}
      name={name}
      label={component.label && i18n.t(component.label)}
      disabled={disabled}
      value={value}
      onChange={onChange}
      error={error}
      description={component.description && i18n.t(component.description)}
      hideLabel={component.hideLabel}
      required={component.validate?.required}
      tooltip={<Tooltip title={component.tooltip && i18n.t(component.tooltip)} />}
    />
  );
};

export default (withFormioControl(FormioCheckbox));
