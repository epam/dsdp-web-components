import React, {
  useCallback,
  useState,
} from 'react';
import { makeStyles } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import SwapVertIcon from '@material-ui/icons/SwapVert';
import IconButton from '#web-components/components/IconButton';
import SearchInput from '#web-components/components/SearchInput';
import BottomSheet from '#web-components/components/BottomSheet';
import { Order } from '#web-components/types/table';
import MenuList from '#web-components/components/MenuList';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import styles from './Toolbar.styles';

const useStyles = makeStyles(styles, { name: 'Toolbar' });

interface ToolbarProps {
  onRequestSort: (event: React.MouseEvent<unknown>, property: string, direction: Order) => void;
  itemsSort: { id: string, key: string, title: string, direction: Order }[],
  placeholder?: string,
  onSearch?: (str: string) => void,
  hasSearch?: boolean,
}

export default function Toolbar({
  placeholder, onSearch, onRequestSort, itemsSort, hasSearch,
}: ToolbarProps) {
  const classes = useStyles();
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showSortDrawer, setShowSortDrawer] = useState(false);

  const handleShowSearchInput = useCallback(() => {
    setShowSearchInput(!showSearchInput);
  }, [showSearchInput]);

  const handleShowSortDrawer = useCallback(() => {
    setShowSortDrawer(!showSortDrawer);
  }, [showSortDrawer]);

  function handleRequestSort(
    event: React.MouseEvent<unknown>,
    property: string,
    direction: Order,
  ) {
    onRequestSort(event, property, direction);
    setShowSortDrawer(false);
  }

  return (
    <div className={classes.root}>
      <IconButton
        onClick={handleShowSortDrawer}
        isActive={showSortDrawer}
      >
        <SwapVertIcon />
      </IconButton>
      {hasSearch && (
        <IconButton
          className={classes.searchIcon}
          onClick={handleShowSearchInput}
          isActive={showSearchInput}
        >
          <SearchIcon />
        </IconButton>
      )}
      {(showSearchInput && onSearch && placeholder) && (
        <SearchInput
          clearIcon
          disableSearchIcon
          onSearch={onSearch}
          placeholder={placeholder}
          className={classes.searchInput}
        />
      )}
      <BottomSheet
        open={showSortDrawer}
        onToggleDrawer={setShowSortDrawer}
      >
        <MenuList>
          {itemsSort.map((item) => (
            <MenuItem
              key={item.id}
              onClick={(e) => handleRequestSort(e, item.key, item.direction)}
            >
              {item.title}
            </MenuItem>
          ))}
        </MenuList>
      </BottomSheet>
    </div>
  );
}
