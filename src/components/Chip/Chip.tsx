import React from 'react';
import { makeStyles } from '@material-ui/core';
import MuiChip, { ChipProps as MuiChipProps } from '@material-ui/core/Chip';
import CloseIcon from '@material-ui/icons/Close';
import clsx from 'clsx';
import IconButton from '#web-components/components/IconButton';
import styles from './Chip.styles';

const useStyles = makeStyles(styles, { name: 'Chip' });
export interface ChipProps extends MuiChipProps {
  label?: string,
}

export default function Chip({ label, className, ...rest }: Readonly<ChipProps>) {
  const classes = useStyles();
  return (
    <MuiChip
      {...rest}
      label={label}
      className={clsx(classes.chip, className)}
      deleteIcon={(
        <IconButton
          className={classes.deleteIcon}
          aria-label="delete"
          size="small"
          data-xpath="chipDeleteIcon"
        >
          <CloseIcon />
        </IconButton>
      )}
      classes={{
        label: classes.chipLabel,
        disabled: classes.disabled,
      }}
    />
  );
}
