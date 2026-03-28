import React from 'react';
import { Box, makeStyles } from '@material-ui/core';
import Typography from '#web-components/components/Typography';
import { TableProps } from '#web-components/components/Table/Table';
import { FolderIcon } from '#web-components/components/Icons';
import styles from './EmptyPlaceholder.styles';

const useStyles = makeStyles(styles, { name: 'EmptyPlaceholder' });
export type EmptyPlaceholderProps = Pick<TableProps,
'emptyPlaceholder' | 'emptyPlaceholderIcon' | 'emptyPlaceholderInline'>;

export default function EmptyPlaceholder(props: EmptyPlaceholderProps) {
  const { emptyPlaceholder, emptyPlaceholderIcon = <FolderIcon /> } = props;
  const classes = useStyles(props);
  return (
    <Box display="flex" alignItems="center" flexDirection="column" className={classes.root}>
      <Typography variant="h3" component="span">
        <span role="img" aria-label="ok">{emptyPlaceholderIcon}</span>
      </Typography>
      <Typography
        variant="textRegular"
        className={classes.placeholderText}
        align="center"
      >
        {emptyPlaceholder}
      </Typography>
    </Box>
  );
}
