import { WithStyles, withStyles } from '@material-ui/core';
import React from 'react';
import withMediaQuery, { WithMediaQueryProps } from '#web-components/hoc/withMediaQuery';
import styles from './Autocomplete.styles';
import Autocomplete, { AutocompleteProps } from './Autocomplete';

interface Props extends AutocompleteProps, WithMediaQueryProps {
  classes?: Partial<WithStyles<typeof styles>['classes']>;
}

export default withMediaQuery<Props>(
  withStyles(styles)(Autocomplete) as unknown as React.ComponentType<Props>,
);
