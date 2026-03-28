import React from 'react';
import { makeStyles, Box, TypographyProps } from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Typography from '#web-components/components/Typography';
import styles from './DescriptionBox.styles';

const useStyles = makeStyles(styles, { name: 'Description' });

export type DescriptionBoxProps = {
  icon?: React.ReactNode;
  description?: React.ReactNode;
  variant?: Pick<TypographyProps>;
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
};

export default function DescriptionBox({
  icon,
  description,
  classes: customClasses = {},
  variant: typographyVariant = 'textTiny',
}: DescriptionBoxProps) {
  const classes = useStyles({ classes: customClasses });

  return (
    <Box className={classes.descriptionBox}>
      {icon && <Box component="span" className={classes.icon}>{icon}</Box>}
      <Typography variant={typographyVariant}>{description}</Typography>
    </Box>
  );
}
