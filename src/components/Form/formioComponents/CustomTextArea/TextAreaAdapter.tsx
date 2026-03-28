import React, { useCallback } from 'react';
import { makeStyles } from '@material-ui/core';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import Input from '#web-components/components/FormControls/Input';
import { FormControlError } from '#web-components/types/formControls';

import { transformTextCase } from '#web-components/utils';
import { FormI18n } from 'types/form';
import type { TextAreaComponent } from '../../types';
import styles from './CustomTextArea.styles';

interface Props {
  value: string | number,
  name: string;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  component: TextAreaComponent;
  error?: FormControlError;
  disabled?: boolean;
  i18n: {
    t: FormI18n['t']
  }
}

const useStyles = makeStyles(styles);

const TextAreaAdapter: React.FC<Props> = (props: Props) => {
  const DEFAULT_ROWS_COUNT = 3;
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

  const handleChange = useCallback((v: string | number | null) => {
    return onChange(transformTextCase(v, component.case));
  }, [component.case, onChange]);

  return (
    <Input
      id={`${component.id}-${component.key}`}
      value={value || ''}
      name={name}
      onChange={handleChange}
      onBlur={onBlur}
      disabled={disabled}
      placeholder={component.placeholder && i18n.t(component.placeholder)}
      tabIndex={component.tabindex}
      textCase={component.case}
      description={component.description && i18n.t(component.description)}
      error={error}
      textArea={{
        rows: DEFAULT_ROWS_COUNT,
        autoExpand: component.autoExpand,
      }}
    />
  );
};

export default (withFormioControl(TextAreaAdapter));
