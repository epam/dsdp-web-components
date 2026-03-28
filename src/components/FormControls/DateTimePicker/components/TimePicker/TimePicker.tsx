import React from 'react';

import padStart from 'lodash/padStart';
import { WithStyles } from '@material-ui/core';

import Divider from '#web-components/components/Divider';
import Input from '#web-components/components/FormControls/Input';
import Typography from '#web-components/components/Typography';
import styles from './TimePicker.styles';

export type TimePickerProps = {
  // eslint-disable-next-line react/no-unused-prop-types
  date?: string; // TODO: remove prop
  value?: string;
  onChange?: (value?: string) => void;
};

export interface Props extends TimePickerProps, WithStyles<typeof styles> {}

export default class TimePicker extends React.Component<Props> {
  getValue = () => {
    const {
      value,
    } = this.props;
    return value || '00:00';
  };

  getHours = () => {
    const value = this.getValue();
    return value.split(':')[0] || '00';
  };

  getMinutes = () => {
    const value = this.getValue();
    return value.split(':')[1] || '00';
  };

  onHoursChange = (value: string | number | null) => {
    const {
      onChange,
    } = this.props;
    const hours = padStart((value ?? '').toString(), 2, '0');
    const minutes = this.getMinutes();
    const result = [hours, minutes].join(':');

    if (onChange) {
      onChange(result);
    }
  };

  onMinutesChange = (value: string | number | null) => {
    const {
      onChange,
    } = this.props;
    const minutes = padStart((value ?? '').toString(), 2, '0');
    const hours = this.getHours();
    const result = [hours, minutes].join(':');

    if (onChange) {
      onChange(result);
    }
  };

  render() {
    const {
      classes,
    } = this.props;
    const hours = this.getHours();
    const minutes = this.getMinutes();

    return (
      <>
        <Divider className={classes.divider} />
        <div className={classes.root}>
          <Input
            value={hours}
            onChange={this.onHoursChange}
            className="ssd"
            type="number"
            name="hours"
            inputProps={{
              max: 24,
              min: 0,
              className: classes.inputText,
            }}
            // eslint-disable-next-line react/jsx-no-duplicate-props
            InputProps={{
              className: classes.input,
            }}
          />
          <Typography variant="textSmall" className={classes.separator}>:</Typography>
          <Input
            value={minutes}
            onChange={this.onMinutesChange}
            type="number"
            name="minutes"
            inputProps={{
              max: 59,
              min: 0,
              className: classes.inputText,
            }}
            // eslint-disable-next-line react/jsx-no-duplicate-props
            InputProps={{
              className: classes.input,
            }}
          />
        </div>
      </>
    );
  }
}
