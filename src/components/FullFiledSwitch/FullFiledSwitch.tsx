import React from 'react';
import MuiSwitch from '@material-ui/core/Switch';

import { makeStyles } from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import clsx from 'clsx';
import styles from './FullFiledSwitch.styles';

export interface SwitchProps {
  value: boolean;
  onChange: (event: boolean) => void;
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  className?: string;
  disabled?: boolean;
}

const useStyles = makeStyles(styles, { name: 'FullFiledSwitchStyles' });

export default function FullFiledSwitch({
  value,
  onChange,
  classes: customClasses = {},
  className,
  disabled,
}: Readonly<SwitchProps>) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  const classes = useStyles({ classes: customClasses });

  return (
    <MuiSwitch
      checked={value}
      className={clsx(classes.root, className)}
      focusVisibleClassName={classes.focusVisible}
      disableRipple
      disabled={disabled}
      onChange={handleChange}
      classes={{
        root: classes.root,
        switchBase: classes.switchBase,
        thumb: classes.thumb,
        track: classes.track,
        checked: classes.checked,
      }}
    />
  );
}
