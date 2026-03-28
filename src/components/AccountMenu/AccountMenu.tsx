import React from 'react';
import clsx from 'clsx';
import {
  Box, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Typography from '#web-components/components/Typography';
import DropdownMenu from '#web-components/components/DropdownMenu';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import Divider from '#web-components/components/Divider';
import Button, { ButtonVariants } from '#web-components/components/Button';
import NavLink from '#web-components/components/Navbar/components/NavLink';
import UserCircleIcon from '#web-components/components/Icons/UserCircle';

import styles from './AccountMenu.styles';

export interface AccountMenuProps {
  name?: string,
  selected?: boolean,
  disabled?: boolean,
  onProfileClick?: () => void,
  onLogoutClick: () => void,
  xPath: {
    logout: string,
  },
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  profileLabel: string,
  logoutLabel: string,
  shortName: string,
  profilePath: string,
  linkComponent: React.ElementType,
  enableAvatar?: boolean,
  customDropDownIcon?: React.ReactElement,
}

const useStyles = makeStyles(styles, { name: 'AccountMenu' });

export default function AccountMenu({
  name = '',
  selected = false,
  disabled = false,
  onLogoutClick,
  xPath = { logout: 'accountMenu.logout' },
  profileLabel,
  logoutLabel,
  shortName,
  enableAvatar = false,
  profilePath,
  linkComponent,
  classes: customClasses = {},
  customDropDownIcon = undefined,
  onProfileClick = () => {},
}: Readonly<AccountMenuProps>): JSX.Element {
  const classes = useStyles({ classes: customClasses });
  const isDesktopView = useMediaQuery(({ breakpoints }: Theme) => breakpoints.up('desktopS'));

  return (
    <Box className={classes.menu}>
      {isDesktopView ? (
        <DropdownMenu
          iconElement={customDropDownIcon}
          triggerElement={(
            enableAvatar ? (
              <div className={classes.desktopNameWrapper}>
                <span>
                  <UserCircleIcon />
                </span>
                <Typography variant="accentSmallCompact">{shortName}</Typography>
              </div>
            ) : (
              <Typography variant="accentSmallCompact">{shortName}</Typography>
            )
          )}
          classes={
        clsx(classes.name, {
          [classes.enabled]: !selected && !disabled,
          [classes.selected]: selected,
          [classes.disabled]: disabled,
        })
      }
          placement="top-start"
        >
          <div>
            {name && (
            <MenuItem className={classes.menuItem}>
              {name}
            </MenuItem>
            )}
            <MenuItem onClick={onProfileClick} className={classes.menuItem}>
              {profileLabel}
            </MenuItem>
            <Divider className={classes.divider} />
            <MenuItem
              data-xpath={xPath.logout}
              onClick={onLogoutClick}
            >
              {logoutLabel}
            </MenuItem>
          </div>
        </DropdownMenu>
      ) : (
        <>
          <Typography
            data-xpath="accountMenu.mobileTrigger"
            variant="accentSmallCompact"
            className={classes.mobileName}
          >
            {shortName}
          </Typography>

          <NavLink component={linkComponent} to={profilePath} name={profileLabel} className={classes.mb4} />
          <Divider />
          <Button
            className={clsx(classes.logoutButton, classes.mb4)}
            variant={ButtonVariants.secondary}
            onClick={onLogoutClick}
          >
            {logoutLabel}
          </Button>
        </>
      )}
    </Box>
  );
}
