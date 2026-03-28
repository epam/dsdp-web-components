import React, { useCallback, useEffect, useMemo } from 'react';
import { makeStyles } from '@material-ui/core';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import { FormControlError } from '#web-components/types/formControls';
import { FormComponent, SelectComponent } from '#web-components/components/Form/types';
import Autocomplete from '#web-components/components/FormControls/Autocomplete';
import { ItemProps } from '#web-components/components/FormControls/Autocomplete/Autocomplete';
import { FormI18n } from 'types/form';
import { isEmpty } from 'lodash';
import { useEventCallback } from '#web-components/utils/common';
import styles from './CustomAutocomplete.styles';

interface AutocompleteAdapterProps {
  value: ItemProps | ItemProps[];
  name: string;
  onChange: (value: unknown) => void;
  component: FormComponent;
  options: ItemProps[];
  onInputChange?: (value: string | number) => void;
  onInputFocus?: () => void;
  onInputBlur?: () => void;
  valueFormatter: (value: ItemProps | ItemProps[], useEmptyValue?: boolean) => ItemProps | ItemProps[];
  error?: FormControlError;
  disabled?: boolean;
  noOptionsText?: string;
  i18n: {
    t: FormI18n['t'],
  };
  isSearchingOnServer?: boolean;
}

const useStyles = makeStyles(styles);

function AutocompleteAdapter({
  name,
  value,
  onChange,
  component: componentDefinition,
  onInputChange,
  onInputFocus,
  onInputBlur,
  valueFormatter,
  noOptionsText,
  error,
  disabled,
  i18n,
  options,
  isSearchingOnServer,
} : Readonly<AutocompleteAdapterProps>) {
  const component = componentDefinition as SelectComponent;
  useStyles();
  /*
    please don't remove memoize because it prevents resetting input value
    from material.ui v.4 source: material-ui/lab/esm/useAutocomplete/useAutocomplete.js
    React.useEffect(function () {
      resetInputValue(null, value);
    }, [value, resetInputValue]);
  */
  const formattedValue = useMemo(() => valueFormatter(value), [value, valueFormatter]);
  const [searchText, setSearchText] = React.useState<string>('');

  const handleChange = useCallback((val: ItemProps | ItemProps[] | null) => {
    onChange(val);
  }, [onChange]);

  const handleInputChange = (v: string | number, reason: string) => {
    setSearchText(String(v ?? ''));
    if (onInputChange && reason !== 'reset') {
      onInputChange?.(v);
    }
  };

  const resetInputValue = useEventCallback((newValue: typeof value) => {
    let newInputValue;
    if (component.multiple) {
      newInputValue = '';
    } else if (isEmpty(newValue)) {
      newInputValue = '';
    } else {
      const optionLabel = (newValue as ItemProps).label;
      newInputValue = typeof optionLabel === 'string' ? optionLabel : '';
    }

    if (searchText === newInputValue) {
      return;
    }

    setSearchText(newInputValue);

    // This function is based on material.ui v.4 source: material-ui/lab/esm/useAutocomplete/useAutocomplete.js
    // but sending input change with reason 'reset' is not fit our needs
    // Absence of this lines may cause some issues in future, so let it be here but commented
    // if (onInputChange) {
    //   onInputChange(newInputValue, 'reset');
    // }
  });
  // now mui Autocomplete input is controlled, so we need to filter options by ourselves
  const filteredOptions = useMemo(() => {
    if (isSearchingOnServer) {
      return options;
    }

    const inputValue = searchText.toLowerCase();

    return options.filter((option) => {
      const optionLabel = typeof option.label === 'string' ? option.label : '';
      return optionLabel.toLowerCase().includes(inputValue);
    });
  }, [isSearchingOnServer, options, searchText]);

  useEffect(() => {
    resetInputValue(value);
  }, [resetInputValue, value]);

  return (
    <Autocomplete
      id={`${component.id}-${component.key}`}
      name={name}
      value={formattedValue}
      onChange={handleChange}
      options={filteredOptions}
      multiple={component.multiple}
      onInputChange={handleInputChange}
      onInputFocus={onInputFocus}
      onInputBlur={onInputBlur}
      disabled={disabled}
      hiddenLabel
      tabIndex={component.tabindex ? parseInt(component.tabindex, 10) : undefined}
      placeholder={component.placeholder && i18n.t(component.placeholder)}
      description={component.description && i18n.t(component.description)}
      error={error}
      noOptionsText={noOptionsText}
      inputValue={isSearchingOnServer ? searchText : undefined}
    />
  );
}

export default withFormioControl(AutocompleteAdapter);
