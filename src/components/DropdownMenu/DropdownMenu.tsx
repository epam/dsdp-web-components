import React, {
  useCallback, useRef, useState,
} from 'react';
import clsx from 'clsx';
import { makeStyles, PopperPlacementType } from '@material-ui/core';
import Button from '@material-ui/core/Button';
import MenuList from '#web-components/components/MenuList';
import Popper from '#web-components/components/Popper';
import ArrowDropDownIcon from '#web-components/components/Icons/ArrowDropDownIcon';
import styles from './DropdownMenu.styles';

export interface DropdownMenuProps {
  children: React.ReactNode | Element[],
  triggerElement: React.ReactNode;
  placement?: PopperPlacementType,
  classes?: string;
  popperClassName?: string;
  fullWidth?: boolean;
  xpath?: string;
  iconElement?: React.ReactElement | undefined;
  hideIcon?: boolean;
  activatorComponent?: React.ComponentType | typeof Button;
}

const useStyles = makeStyles(styles, { name: 'DropdownMenu' });

export default function DropdownMenu({
  children,
  triggerElement,
  classes: propClasses,
  popperClassName,
  fullWidth,
  placement = 'bottom-end',
  xpath,
  hideIcon,
  iconElement,
  activatorComponent: ActivatorComponent = Button,
}: Readonly<DropdownMenuProps>): JSX.Element {
  const classes = useStyles({ placement: placement.split('-')[0] });
  const [open, setOpen] = useState<boolean>(false);
  const anchorEl = useRef<HTMLButtonElement | null>(null);
  const handleClick = useCallback(() => {
    setOpen((prevStateOfOpen) => !prevStateOfOpen);
  }, []);
  const handleMenuItemClick = useCallback(() => {
    setOpen(false);
  }, []);

  const renderIcon = () => {
    if (hideIcon) return null;

    const className = clsx(iconElement?.props?.className, { [classes.arrowUp]: open });

    if (iconElement) {
      return React.cloneElement(iconElement, { className });
    }

    return <ArrowDropDownIcon className={className} />;
  };

  return (
    <div className={classes.root} data-xpath={xpath}>
      <ActivatorComponent
        disableRipple
        ref={anchorEl}
        onClick={handleClick}
        aria-expanded={open}
        className={clsx(propClasses)}
      >
        <>
          {hideIcon ? triggerElement : (
            <span className={classes.children}>
              {triggerElement}
            </span>
          )}
          {renderIcon()}
        </>
      </ActivatorComponent>
      <Popper
        open={open}
        onClose={setOpen}
        anchorEl={anchorEl}
        placement={placement}
        fullWidth={fullWidth}
        className={clsx(classes.popper, popperClassName)}
      >
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events */}
        <div onClick={handleMenuItemClick}>
          <MenuList size="small">
            {children}
          </MenuList>
        </div>
      </Popper>
    </div>
  );
}
