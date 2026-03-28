import React from 'react';
import { Box, makeStyles } from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import clsx from 'clsx';
import Typography from '#web-components/components/Typography';
import Tooltip from '#web-components/components/Tooltip';
import styles from './TopBar.styles';

const useStyles = makeStyles(styles, { name: 'TopBar' });

export interface TopBarProps {
  name?: string,
  fullName?: string,
  children?: React.ReactNode;
  customClasses?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>;
}

export default function TopBar({
  name = '', fullName = '', children = null, customClasses = {},
}: Readonly<TopBarProps>) {
  const classes = useStyles();
  const isVisibleRegistryName = name && fullName;
  return (
    <Box className={clsx(customClasses?.root || classes.root, {
      [classes.alignRight]: !isVisibleRegistryName,
      [classes.children]: children,
    })}
    >
      {isVisibleRegistryName
        && (
          <Tooltip title={fullName} enterDelay={300}>
            <Typography component="span" variant="h6" className={classes.name}>{name}</Typography>
          </Tooltip>
        )}
      {children}
    </Box>
  );
}
