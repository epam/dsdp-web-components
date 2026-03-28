import React from 'react';
import { makeStyles } from '@material-ui/core';
import Typography from '#web-components/components/Typography';
import styles from './PropertyValueItem.styles';

type PropertyValueItemProps = {
  property: string,
  value: string | React.ReactNode,
  className?: string,
};

const useStyles = makeStyles(styles, { name: 'PropertyValueItem' });

export default function PropertyValueItem({ property, value, className }: PropertyValueItemProps) {
  const classes = useStyles();
  return (
    <div className={className}>
      <Typography variant="textTiny" className={classes.property}>{property}</Typography>
      <Typography variant="textRegular" className={classes.value}>{value}</Typography>
    </div>
  );
}
