import { Box, makeStyles } from '@material-ui/core';
import React from 'react';
import Typography from '#web-components/components/Typography';
import styles from '#web-components/components/AccountMenu/components/TextAvatar/TextAvatar.styles';

const useStyles = makeStyles(styles, { name: 'TextAvatar' });

export default function TextAvatar({
  name,
}:{ name: string | undefined }) {
  const classes = useStyles();

  const avatarLetters = name
    ?.split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return (
    <Box className={classes.avatar}>
      <Typography variant="accentSmallCompact">{avatarLetters}</Typography>
    </Box>
  );
}
