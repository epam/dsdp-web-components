import React from 'react';
import {
  makeStyles, Theme, Typography as MuiTypography, TypographyProps as MuiTypographyProps,
} from '@material-ui/core';
import clsx from 'clsx';

import styles from './Typography.styles';

export type TypographyProps = Pick<MuiTypographyProps, 'children' | 'className' | 'gutterBottom' | 'align'> & {
  halfOpacity?: boolean;
  // TODO change keyof typeof textStyles to ThemeTypography after implementing OS theme
  variant?: Exclude<keyof ReturnType<typeof styles>, 'halfOpacity' | 'root' | 'mb1'>;
  component?: React.ElementType;
  'data-xpath'?: string;
  color?: keyof Theme['colors']['text'];
  href?: string | undefined
  title?: string | undefined
};

const useStyles = makeStyles(styles, { name: 'Typography' });

const componentMapping = (variant: TypographyProps['variant']): React.ElementType => {
  switch (variant) {
    case 'h1': return 'h1';
    case 'h2': return 'h2';
    case 'h3': return 'h3';
    case 'h4': return 'h4';
    case 'h5': return 'h5';
    case 'h6': return 'h6';
    case 'h7': return 'p';
    case 'h1Landing': return 'h1';
    case 'h2Landing': return 'h2';
    case 'h3Landing': return 'h3';
    case 'h4Landing': return 'h4';
    case 'h5Landing': return 'h5';

    default: return 'p';
  }
};

export default function Typography({
  children, variant, className, gutterBottom, align, component, color,
  halfOpacity = false,
  'data-xpath': dataXpath,
  href,
  title,
}: TypographyProps) {
  const {
    halfOpacity: hOpacity, root, mb1, ...classes
  } = useStyles({ color });
  return (
    <MuiTypography
      component={component || componentMapping(variant)}
      className={clsx(variant && classes[variant], root, className, halfOpacity && hOpacity)}
      gutterBottom={gutterBottom}
      align={align}
      data-xpath={dataXpath}
      classes={{
        gutterBottom: mb1,
      }}
      {...component === 'a' && { href, title }}
    >
      {children}
    </MuiTypography>
  );
}
