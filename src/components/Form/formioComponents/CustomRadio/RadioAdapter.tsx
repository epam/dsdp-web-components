import React, { useMemo } from 'react';
import { makeStyles } from '@material-ui/core';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import RadioGroup from '#web-components/components/FormControls/RadioGroup';
import { FormControlError } from '#web-components/types/formControls';

import { FormI18n } from 'types/form';
import type { RadioComponent } from '../../types';
import styles from './CustomRadio.styles';

interface Props {
  value: string;
  name?: string;
  onChange: (value: unknown) => void;
  component: RadioComponent;
  error?: FormControlError;
  disabled?: boolean;
  i18n: {
    t: FormI18n['t'],
  };
}

const useStyles = makeStyles(styles);

const FormioRadio: React.FC<Props> = (props: Props) => {
  const {
    value,
    name,
    onChange,
    component,
    error,
    disabled,
    i18n,
  } = props;
  useStyles();

  const labelPosition = useMemo(() => {
    const { optionsLabelPosition } = component;

    if (optionsLabelPosition === 'left') {
      return 'start';
    }

    if (optionsLabelPosition === 'right') {
      return 'end';
    }

    return optionsLabelPosition;
  }, [component]);
  const localizedItems = useMemo(
    () => component.values.map((v) => ({ ...v, label: v.label && i18n.t(v.label) })),
    [component.values, i18n],
  );

  return (
    <RadioGroup
      disabled={disabled}
      items={localizedItems}
      row={component.inline}
      labelPlacement={labelPosition}
      value={value}
      name={name}
      onChange={onChange}
      error={error}
      description={component.description && i18n.t(component.description)}
    />
  );
};

export default (withFormioControl(FormioRadio));
