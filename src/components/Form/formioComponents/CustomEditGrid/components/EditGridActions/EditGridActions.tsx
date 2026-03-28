import React from 'react';
import {
  Theme,
  makeStyles,
  useMediaQuery,
} from '@material-ui/core';
import clsx from 'clsx';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import PopperButton from '#web-components/components/PopperButton';
import { ButtonType } from '#web-components/types/popper';
import MenuIcon from '#web-components/components/Icons/MenuIcon';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import MenuList from '#web-components/components/MenuList';
import type { i18n as I18n } from 'i18next';
import BottomSheet from '#web-components/components/BottomSheet';
import InlineButton from '#web-components/components/InlineButton';
import styles from './EditGridActions.styles';

type EditGridActionsProps = {
  additionalActions: Array<{ label: string, code: string }>;
  onAction: (code: string) => void;
  onDeleteClick: () => void,
  onEditClick: () => void,
  onViewClick: () => void,
  viewButtonText: string,
  deleteButtonText: string,
  editButtonText: string,
  drawerText: string,
  editButtonDisabled?: boolean,
  deleteButtonDisabled?: boolean,
  readOnly?: boolean,
  hideViewButton?: boolean,
  i18n: I18n,
};

const useStyles = makeStyles(styles, { name: 'EditGridActions' });

export default function EditGridActions({
  onDeleteClick,
  onEditClick,
  onViewClick,
  deleteButtonText,
  editButtonText,
  viewButtonText,
  drawerText,
  editButtonDisabled,
  deleteButtonDisabled,
  readOnly,
  hideViewButton,
  additionalActions,
  onAction,
  i18n,
}: EditGridActionsProps) {
  const [open, setOpen] = React.useState<boolean>(false);
  const classes = useStyles();
  const isLessThanTabletL = useMediaQuery(({ breakpoints }: Theme) => breakpoints.down('tabletL'), { noSsr: true });
  const isEmptyAdditionalActions = additionalActions.length === 0 || additionalActions[0].code.length === 0;

  if (readOnly && hideViewButton && isEmptyAdditionalActions) {
    return null;
  }

  function renderAdditionalActions() {
    function handleClick(code: string) {
      onAction(code);
      setOpen(false);
    }
    if (isEmptyAdditionalActions) {
      return null;
    }
    return (
      <div>
        <div className={classes.actionsContainer}>
          {
            additionalActions.map((action) => (
              <MenuItem
                onClick={() => handleClick(action.code)}
                className={classes.menuItem}
                key={action.code}
              >
                {i18n.t(action.label)}
              </MenuItem>
            ))
          }
        </div>
        {
          (!hideViewButton && !isLessThanTabletL) && (
            <hr className={classes.line} />
          )
        }
      </div>
    );
  }

  function renderMenuList() {
    return (
      <MenuList className={classes.menuList}>
        <div>
          {renderAdditionalActions()}
          {
            readOnly && !hideViewButton && (
              <MenuItem
                onClick={onViewClick}
                className={classes.menuItem}
              >
                {viewButtonText}
              </MenuItem>
            )
          }
          {
            !readOnly && (
              <MenuItem
                onClick={onEditClick}
                className={classes.menuItem}
                disabled={editButtonDisabled}
              >
                {editButtonText}
              </MenuItem>
            )
          }
          {
            !readOnly && (
              <>
                <hr className={clsx(classes.line, classes.divider)} />
                <MenuItem
                  onClick={onDeleteClick}
                  className={clsx(classes.menuItem, classes.menuItemDelete)}
                  disabled={deleteButtonDisabled}
                >
                  {deleteButtonText}
                </MenuItem>
              </>
            )
          }
        </div>
      </MenuList>
    );
  }

  if (isLessThanTabletL) {
    return (
      <>
        <InlineButton
          rightIcon={<ArrowDropDownIcon />}
          size="small"
          onLinkClick={() => setOpen(true)}
        >
          {drawerText}
        </InlineButton>
        <BottomSheet
          open={open}
          onToggleDrawer={setOpen}
        >
          {renderMenuList()}
        </BottomSheet>
      </>
    );
  }

  return (
    <PopperButton
      buttonType={ButtonType.icon}
      buttonProps={{
        children: <MenuIcon />,
        'aria-label': 'table options',
      }}
      placement="bottom-end"
      open={open}
      onClose={setOpen}
    >
      {renderMenuList()}
    </PopperButton>
  );
}
