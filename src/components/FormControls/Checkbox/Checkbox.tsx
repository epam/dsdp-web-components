import { WithStyles } from '@material-ui/core/styles';
import React, { Component } from 'react';
import MuiCheckbox from '@material-ui/core/Checkbox';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import clsx from 'clsx';
import { FormControlError } from '#web-components/types/formControls';
import FieldError from '#web-components/components/FieldError';
import DescriptionBox from '#web-components/components/DescriptionBox';
import Typography from '#web-components/components/Typography';
import styles from './Checkbox.styles';

export interface CheckboxProps {
  value: boolean;
  onChange: (value: boolean) => void;
  id: string;
  name?: string;
  label?: string;
  disabled?: boolean;
  error?: FormControlError;
  hideLabel?: boolean;
  description?: string;
  required?: boolean;
  tooltip?: React.ReactNode;
}

export interface Props extends CheckboxProps, WithStyles<typeof styles> {}

export class Checkbox extends Component<Props> {
  setValue = (event: React.ChangeEvent<{ checked: boolean }>) => {
    this.props.onChange(event.target.checked);
  };

  render() {
    const {
      value,
      id,
      classes,
      label,
      disabled,
      name,
      error,
      hideLabel,
      description,
      required,
      tooltip,
    } = this.props;

    return (
      <>
        <FormControlLabel
          className={clsx(classes.label, required && 'field-required', error && classes.error)}
          control={(
            <MuiCheckbox
              id={id}
              name={name}
              checked={value}
              onChange={this.setValue}
              className={classes.root}
              disabled={disabled}
              color="default"
              disableRipple
            />
          )}
          label={!hideLabel
            && (
              <>
                <Typography
                  variant="textRegular"
                  component="span"
                  className={classes.labelText}
                >
                  {label}
                </Typography>
                {tooltip}
              </>
            )}
        />
        {description && <DescriptionBox description={description} />}
        {error && (
          <FieldError error={error} />
        )}
      </>
    );
  }
}
