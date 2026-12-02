import React from 'react';
import clsx from 'clsx';
import {
  Box, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import Typography from '#web-components/components/Typography';
import TextAvatar from '#web-components/components/AccountMenu/components/TextAvatar';
import DropdownMenu from '#web-components/components/DropdownMenu';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import Divider from '#web-components/components/Divider';
import Button, { ButtonVariants } from '#web-components/components/Button';
import NavLink from '#web-components/components/Navbar/components/NavLink';
import SignOutIcon from '#web-components/components/Icons/SignOut';

import styles from './AccountMenu.styles';

export interface AccountMenuProps {
  name?: string,
  selected?: boolean,
  disabled?: boolean,
  onProfileClick?: () => void,
  onLogoutClick: () => void,
  onBackToPortalClick?: () => void,
  backToPortalPath?: string,
  xPath: {
    logout: string,
    avatar?: string,
    avatarPlaceholder?: string,
  },
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  profileLabel: string,
  logoutLabel: string,
  backToPortalLabel?: string,
  shortName: string,
  profilePath: string,
  linkComponent: React.ElementType,
  enableAvatar?: boolean,
  avatarSrc?: string,
  customDropDownIcon?: React.ReactElement,
  showProfileIcon?: boolean,
  showBackToPortalIcon?: boolean,
  showUserNameInsteadProfileLabel?: boolean,
  showFullNameInDropdown?: boolean,
}

const useStyles = makeStyles(styles, { name: 'AccountMenu' });

export default function AccountMenu({
  name = '',
  selected = false,
  disabled = false,
  onLogoutClick,
  onBackToPortalClick = undefined,
  xPath = { logout: 'accountMenu.logout' },
  profileLabel,
  logoutLabel,
  backToPortalLabel = undefined,
  shortName,
  enableAvatar = false,
  avatarSrc = undefined,
  profilePath,
  linkComponent,
  classes: customClasses = {},
  customDropDownIcon = undefined,
  onProfileClick = () => {},
  showProfileIcon = false,
  showBackToPortalIcon = false,
  backToPortalPath = undefined,
  showUserNameInsteadProfileLabel = false,
  showFullNameInDropdown = true,
}: Readonly<AccountMenuProps>): JSX.Element {
  const classes = useStyles({ classes: customClasses });
  const isDesktopView = useMediaQuery(({ breakpoints }: Theme) => breakpoints.up('desktopS'));

  const avatarIcon = avatarSrc
    ? <img src={avatarSrc} alt="" className={classes.avatarImage} data-xpath={xPath.avatar} />
    : <TextAvatar name={shortName} dataXpath={xPath.avatarPlaceholder} />;

  return (
    <Box className={classes.menu}>
      {isDesktopView ? (
        <DropdownMenu
          fullWidth
          iconElement={customDropDownIcon}
          triggerElement={(
            enableAvatar ? (
              <div className={classes.desktopNameWrapper}>
                {avatarIcon}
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
            {showFullNameInDropdown && name && (
            <MenuItem className={classes.menuItem}>
              {name}
            </MenuItem>
            )}
            <MenuItem onClick={onProfileClick} className={classes.menuItem}>
              {profileLabel}
            </MenuItem>
            {backToPortalLabel && onBackToPortalClick && (
              <MenuItem onClick={onBackToPortalClick} className={classes.menuItem}>
                {backToPortalLabel}
              </MenuItem>
            )}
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
          {!showUserNameInsteadProfileLabel && (
            <Typography
              data-xpath="accountMenu.mobileTrigger"
              variant="accentSmallCompact"
              className={classes.mobileName}
            >
              {shortName}
            </Typography>
          )}
          <NavLink
            component={linkComponent}
            to={profilePath}
            name={showUserNameInsteadProfileLabel ? shortName : profileLabel}
            className={!backToPortalLabel || !backToPortalPath ? classes.mb4 : undefined}
            icon={showProfileIcon ? <TextAvatar name={shortName} dataXpath={xPath.avatarPlaceholder} /> : undefined}
          />
          {backToPortalLabel && backToPortalPath && (
            <NavLink
              component={linkComponent}
              to={backToPortalPath}
              name={backToPortalLabel}
              className={classes.mb4}
              icon={showBackToPortalIcon ? <SignOutIcon /> : undefined}
            />
          )}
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
