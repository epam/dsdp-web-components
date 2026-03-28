import { Theme } from '@material-ui/core';
import { isEqual } from 'lodash';
import React from 'react';
import { ThemeProvider } from '@material-ui/core/styles';
import FlashMessage from '#web-components/components/FlashMessage';
import { getTypeOfValue } from '#web-components/components/Form/utils';
import { FormControlError } from '#web-components/types/formControls';

interface Props {
  value: unknown;
  options?: unknown[];
  onChange: (value: unknown, flags?: Record<string, unknown>) => void;
  onMount?: () => void;
}

interface ProviderProps {
  theme: Theme;
  emptyValue: unknown;
  invalidComponentValueMessage: string;
  checkFormat: (value: unknown) => boolean;
  error: FormControlError;
}

interface State {
  value: unknown;
  error: FormControlError;
  options?: unknown[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const withFormioControl = <P extends Props>(Component: React.ComponentType<P>) : any => {
  class WithFormioControl extends React.Component<P & ProviderProps, State> {
    constructor(props: P & ProviderProps) {
      super(props);
      this.state = {
        value: props.value,
        error: props.error,
        options: props.options,
      };
    }

    componentDidMount(): void {
      const { onMount } = this.props;
      onMount?.();
    }

    componentDidUpdate(prevProps: Props) {
      const { value, options } = this.props;
      if (!isEqual(prevProps.value, value)) {
        // eslint-disable-next-line react/no-did-update-set-state
        this.setState({ value });
      }
      if (!isEqual(prevProps.options, options)) {
        // eslint-disable-next-line react/no-did-update-set-state
        this.setState({ options });
      }
    }

    setValue = (value: unknown) => {
      this.setState(
        () => ({ value }),
        () => this.props.onChange(this.state.value),
      );
    };

    render() {
      const {
        value, onChange, theme, checkFormat, emptyValue, invalidComponentValueMessage, ...props
      } = this.props;
      const { value: stateValue, error: stateError, options: stateOptions } = this.state;
      const isValidComponentValue = checkFormat(stateValue);

      return (
        <ThemeProvider theme={theme}>
          <Component
            {...props as P}
            error={stateError}
            theme={theme}
            value={isValidComponentValue ? (stateValue || emptyValue) : emptyValue}
            onChange={this.setValue}
            options={stateOptions}
          />
          {!isValidComponentValue && (
            <FlashMessage
              status="error"
              message={
                invalidComponentValueMessage
                  .replace('{invalidValue}', getTypeOfValue(stateValue))
                  .replace('{value}', getTypeOfValue(emptyValue))
              }
            />
          )}
        </ThemeProvider>
      );
    }
  }

  return WithFormioControl;
};

export default withFormioControl;
