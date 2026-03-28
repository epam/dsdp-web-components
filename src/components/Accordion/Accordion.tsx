import {
  makeStyles, Box, Collapse,
} from '@material-ui/core';
import clsx from 'clsx';
import React, { useCallback, useState } from 'react';
import { ChevronDownIcon } from '#web-components/components/Icons';
import Typography from '#web-components/components/Typography';
import { TypographyProps } from '#web-components/components/Typography/Typography';
import styles from './Accordion.styles';

type AccordionProps = {
  label: string | React.ReactElement;
  labelVariant?: TypographyProps['variant']
  className?: string;
  children: React.ReactElement | React.ReactElement[];
  expanded?: boolean;
  fullWidth?: boolean;
  dataXpath?: string;
};

const useStyles = makeStyles(styles, { name: 'Accordion' });

export default function Accordion({
  label, className, labelVariant = 'h7', children, expanded = false, fullWidth, dataXpath,
}: AccordionProps) {
  const classes = useStyles();
  const [open, setOpen] = useState(expanded);
  const handleClick = useCallback(() => setOpen((o) => !o), []);
  return (
    <div className={className} data-xpath={dataXpath}>
      <Box
        onClick={handleClick}
        className={clsx(classes.label, fullWidth && classes.fullWidth)}
      >
        <Typography variant={labelVariant}>{label}</Typography>
        <ChevronDownIcon className={clsx(classes.icon, open && classes.iconActive)} />
      </Box>
      <Collapse in={open} classes={{ wrapper: classes.content }}>
        {children}
      </Collapse>
    </div>
  );
}
