import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { debounce } from 'lodash';
import {
  Box, InputAdornment, makeStyles,
} from '@material-ui/core';
import { Trans } from 'react-i18next';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import { CircleNotchIcon } from '@phosphor-icons/react';
import clsx from 'clsx';
import CloseIcon from '@material-ui/icons/Close';
import Input from '#web-components/components/FormControls/Input';
import { SearchIcon } from '#web-components/components/Icons';
import IconButton from '#web-components/components/IconButton';
import Button, { ButtonVariants } from '#web-components/components/Button';
import styles from './SearchInput.styles';
import MenuItem from '../MenuList/components/MenuItem';
import MenuList from '../MenuList';
import Typography from '../Typography';
import Popper from '../Popper';
import Divider from '../Divider';

const SEARCH_DEBOUNCE_TIMEOUT_MS = 500;

const useStyles = makeStyles(styles, { name: 'SearchInput' });

export type GroupedData = {
  groupName: string,
  groupKey?: string,
  items: Array<{
    label: string,
    value: string,
  }>
};

export interface SearchInputProps {
  onSearch: (str: string) => void,
  label?: string,
  placeholder: string,
  disableSearchIcon?: boolean,
  searchIcon?: React.ReactElement,
  clearIcon?: boolean,
  className?: string,
  value?: string,
  dropdown?: boolean,
  dropdownOptions?: Array<GroupedData>,
  onSearchItemClick?: (itemValue: string, groupName: string, groupKey?: string) => void,
  isLoading?: boolean,
  onDropdownClose?: () => void,
  isError?: boolean,
  onRetry?: () => void,
  errorTitle?: string,
  errorDescription?: string,
  errorRetryLabel?: string,
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  errorIcon?: React.ReactElement,
  doNotClearOnBlur?: boolean,
  popperAnchorEl?: React.RefObject<HTMLElement>,
}

export default function SearchInput({
  label, placeholder, onSearch, disableSearchIcon, searchIcon, clearIcon, className, dropdownOptions, dropdown,
  value, onSearchItemClick,
  isLoading,
  onDropdownClose,
  isError,
  onRetry,
  errorTitle,
  errorDescription,
  errorRetryLabel,
  classes: customClasses,
  errorIcon,
  doNotClearOnBlur,
  popperAnchorEl,
}: Readonly<SearchInputProps>) {
  const classes = useStyles({ classes: customClasses });
  const [search, setSearch] = useState('');
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const handleSearchChange = useCallback((str: string | number | null) => {
    setSearch(String(str ?? ''));
  }, []);

  const debouncedOnSearch = useMemo(() => {
    return debounce((v) => {
      onSearch(v);
    }, SEARCH_DEBOUNCE_TIMEOUT_MS);
  }, [onSearch]);

  const handleClear = useCallback(() => {
    setSearch('');
  }, []);
  useEffect(() => {
    debouncedOnSearch(search);
  }, [debouncedOnSearch, search]);
  useEffect(() => {
    setSearch(value || '');
  }, [value]);

  const handleItemClick = useCallback((itemValue: string, groupName: string, groupKey?: string) => () => {
    if (onSearchItemClick) {
      onSearchItemClick(itemValue, groupName, groupKey);
    }
  }, [onSearchItemClick]);

  const handleDropdownClose = useCallback(() => {
    if (onDropdownClose) {
      onDropdownClose();
    }
    if (!doNotClearOnBlur) {
      setSearch('');
    }
  }, [onDropdownClose, doNotClearOnBlur]);

  return (
    <>
      <Input
        ref={searchInputRef}
        className={clsx(classes.search, className)}
        isLabelShrink
        label={label}
        placeholder={placeholder}
        name="search"
        onChange={handleSearchChange}
        size="medium"
        value={search}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {!disableSearchIcon && (searchIcon || <SearchIcon />)}
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {isLoading && <CircleNotchIcon className={classes.loadingIndicator} size={18} />}
              {clearIcon && search.length > 0 && <IconButton onClick={handleClear}><CloseIcon /></IconButton>}
            </InputAdornment>
          ),
        }}
      />
      {dropdown && dropdownOptions && (
        <Box
          hidden={!(search && (dropdownOptions.length || isError))}
        >
          <Popper
            open={Boolean(search && (dropdownOptions.length || isError))}
            onClose={handleDropdownClose}
            anchorEl={popperAnchorEl || searchInputRef}
            placement="bottom-start"
            fullWidth
            offsetTop={1}
            disableFlip
            disablePortal
          >
            {isError ? (
              <Box className={classes.errorContainer}>
                {errorIcon && <Box>{errorIcon}</Box>}
                <Typography className={classes.errorTitle} variant="accentBig">
                  <Trans components={{ br: <br /> }}>{errorTitle}</Trans>
                </Typography>
                <Typography className={classes.errorDescription} variant="textRegular">
                  <Trans components={{ br: <br /> }}>{errorDescription}</Trans>
                </Typography>
                {onRetry && (
                  <Button variant={ButtonVariants.primary} onClick={onRetry}>
                    {errorRetryLabel}
                  </Button>
                )}
              </Box>
            ) : (
              <MenuList size="small" className={classes.menuList}>
                {dropdownOptions.map((group, groupIndex) => (
                  <li key={group.groupName}>
                    {groupIndex > 0 && <Divider className={classes.groupDivider} />}
                    <Typography
                      className={classes.group}
                      variant="textSmallCompact"
                    >
                      {`${group.groupName} (${group.items.length})`}
                    </Typography>

                    {group.items.length > 0 && (
                      <MenuList>
                        {group.items.map((item, index) => (
                          <MenuItem
                            className={classes.searchItem}
                            // eslint-disable-next-line react/no-array-index-key
                            key={`${item.value}${index}`}
                            onClick={handleItemClick(item.value, group.groupName, group.groupKey)}
                          >
                            {item.label}
                          </MenuItem>
                        ))}
                      </MenuList>
                    )}
                  </li>
                ))}
              </MenuList>
            )}
          </Popper>
        </Box>
      )}
    </>
  );
}
