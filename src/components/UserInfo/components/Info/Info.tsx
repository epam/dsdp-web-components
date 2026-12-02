import React from 'react';
import { Box, makeStyles } from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import clsx from 'clsx';
import Typography from '#web-components/components/Typography';

import styles from './Info.styles';

export type InfoProps = {
  caption: string,
  value: string,
  secondaryValue?: boolean,
  dataXPathConfig?: { caption?: string, text?: string },
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  className?: string
};

const useStyles = makeStyles(styles, { name: 'Info' });

export default function Info({
  caption, value, secondaryValue = false, dataXPathConfig, classes: customClasses = {}, className,
}: Readonly<InfoProps>) {
  const classes = useStyles({ classes: customClasses });

  return (
    <Box className={clsx(classes.container, className)}>
      <Typography data-xpath={dataXPathConfig?.caption} variant="accentBigMedium" className={classes.caption}>
        {caption}
      </Typography>
      <Typography
        data-xpath={dataXPathConfig?.text}
        variant="textRegular"
        className={clsx(classes.text, secondaryValue && classes.textSecondary)}
      >
        {value}
      </Typography>
    </Box>
  );
}
