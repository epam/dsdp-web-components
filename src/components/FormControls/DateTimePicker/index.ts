import React from 'react';
import { withStyles, withWidth } from '@material-ui/core';

import withMediaQuery from '#web-components/hoc/withMediaQuery';
import styles from './DateTimePicker.styles';
import DateTimePicker, { DateTimePickerProps } from './DateTimePicker';

export default withMediaQuery(
  withWidth()(withStyles(styles)(DateTimePicker)),
) as unknown as React.ComponentClass<DateTimePickerProps>;
