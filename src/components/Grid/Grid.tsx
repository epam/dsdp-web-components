import React, { useMemo } from 'react';
import {
  GridProps, GridSize, Grid as MuiGrid, useTheme,
} from '@material-ui/core';
import clsx from 'clsx';
import { BreakpointOverrides } from '@material-ui/core/styles/createBreakpoints';
import { getGridClassName } from '#web-components/utils/common';

type GridBreakpointProps = {
  [K in keyof BreakpointOverrides]?: GridSize;
};

export default function Grid(props: Omit<GridProps, 'sm' | 'md' | 'lg' | 'xl'> & GridBreakpointProps) {
  const theme = useTheme();
  const breakpointNames = useMemo(() => Object.keys(theme.breakpoints.values), [theme.breakpoints.values]);
  const gridClasses = Object.entries(props)
    .filter(([propName]) => breakpointNames.includes(propName))
    .map(([propName, propValue]) => getGridClassName(propName, propValue));
  const { className } = props;
  const filteredProps = useMemo(
    () => Object.fromEntries(Object.entries(props)
      .filter(([key]) => !breakpointNames.includes(key))),
    [breakpointNames, props],
  );
  return (
    <MuiGrid {...filteredProps} className={clsx([className, ...gridClasses])} />
  );
}
