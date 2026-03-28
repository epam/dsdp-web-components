import React from 'react';
import { makeStyles } from '@material-ui/core';

import Typography from '#web-components/components/Typography';
import FolderIcon from '#web-components/components/Icons/FolderIcon';
import Grid from '#web-components/components/Grid';

import styles from './MenuEmptyListPlaceholder.styles';

interface Props {
  message: string;
  description: string;
}

const useStyles = makeStyles(styles, { name: 'MenuEmptyListPlaceholder' });

export default function MenuEmptyListPlaceholder({ message, description }: Props) {
  const classes = useStyles();
  return (
    <Grid container>
      <Grid item xs={12} tabletL={8}>
        <Typography variant="h1" className={classes.title}><FolderIcon variant="h1" /></Typography>
        <Typography variant="h4" className={classes.message}>{message}</Typography>
        <Typography variant="textRegular" className={classes.description}>{description}</Typography>
      </Grid>
    </Grid>
  );
}
