import { Box, makeStyles } from '@material-ui/core';
import React from 'react';
import clsx from 'clsx';
import Typography from '#web-components/components/Typography';
import styles from '#web-components/components/AccountMenu/components/TextAvatar/TextAvatar.styles';

const useStyles = makeStyles(styles, { name: 'TextAvatar' });

export default function TextAvatar({
  name,
  fullSize = false,
  dataXpath,
}:{ name: string | undefined; fullSize?: boolean; dataXpath?: string }) {
  const classes = useStyles();

  const avatarLetters = name
    ?.split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return (
    <Box data-xpath={dataXpath} className={clsx(classes.avatar, { [classes.fullSize]: fullSize })}>
      <Typography variant="accentSmallCompact">{avatarLetters}</Typography>
    </Box>
  );
}
