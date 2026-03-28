import React, { useState, useCallback } from 'react';
import { makeStyles, Box } from '@material-ui/core';
import clsx from 'clsx';
import ArrowDropDownIcon from '#web-components/components/Icons/ArrowDropDownIcon';
import Typography from '#web-components/components/Typography';
import BottomSheet from '#web-components/components/BottomSheet';
import MenuList from '#web-components/components/MenuList';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import { TabPanelProps } from '#web-components/components/Tabs/components/TabPanel/TabPanel';
import styles from './MobileTabs.styles';

const useStyles = makeStyles(styles, { name: 'MobileTabs' });

type MobileTabsProps = {
  children: Array<React.ReactElement<TabPanelProps>>;
  activeIndex: number;
  onChange: (_event: unknown, activeIndex: number) => void;
};

function MobileTabs({ children, activeIndex, onChange }: MobileTabsProps) {
  const [open, setOpen] = useState(false);
  const classes = useStyles();
  const child = React.Children.toArray(children)[activeIndex || 0];
  let tabName = '';
  if (React.isValidElement(child)) {
    tabName = child.props.title;
  }

  const handleTabChange = useCallback((e: unknown, index: number) => {
    setOpen(false);
    onChange(e, index);
  }, [onChange]);

  const handleOpen = useCallback(() => setOpen(true), []);

  return (
    <>
      <Box
        className={clsx(classes.root, { [classes.active]: open })}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        onClick={handleOpen}
      >
        <Typography variant="accentRegular">{tabName}</Typography>
        <ArrowDropDownIcon className={clsx({ [classes.arrowUp]: open })} />
      </Box>
      <BottomSheet
        open={open}
        onToggleDrawer={setOpen}
      >
        <MenuList>
          {React.Children.map<JSX.Element, React.ReactElement<TabPanelProps>>(
            children,
            ({ props: { title, disabled } }, index) => (
              <MenuItem
                key={title}
                disabled={disabled}
                onClick={(e) => handleTabChange(e, index)}
                selected={activeIndex === index}
              >
                {title}
              </MenuItem>
            ),
          )}
        </MenuList>
      </BottomSheet>
    </>
  );
}

export default MobileTabs;
