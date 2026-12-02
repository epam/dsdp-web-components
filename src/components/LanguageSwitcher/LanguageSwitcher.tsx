import React, { useCallback, useMemo } from 'react';
import {
  Box, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import DoneIcon from '@material-ui/icons/Done';
import LanguageIcon from '@material-ui/icons/Language';
import isoLanguages from 'iso-639-1';
import clsx from 'clsx';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import DropdownMenu from '#web-components/components/DropdownMenu';
import Typography from '#web-components/components/Typography';
import IconButton from '#web-components/components/IconButton';
import styles from './LanguageSwitcher.styles';

const useStyles = makeStyles(styles, { name: 'LanguageSwitcher' });

type LanguageSwitcherProps = {
  language: string,
  languageList: string[],
  onChange: (lang: string) => void,
  hideDropdownIcon?: boolean,
  capitalizeLabel?: boolean,
  // keeps the text trigger below desktopS instead of the icon-only button
  showLabelOnMobile?: boolean,
  hideLanguageIcon?: boolean,
  dropdownIcon?: React.ReactElement,
  className?: string,
};

export default function LanguageSwitcher({
  language, languageList, onChange, hideDropdownIcon, capitalizeLabel, showLabelOnMobile,
  hideLanguageIcon, dropdownIcon, className,
}: Readonly<LanguageSwitcherProps>) {
  const classes = useStyles();
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('desktopS'));
  const showLabel = isDesktop || !!showLabelOnMobile;

  const handleClick = useCallback((lang: string) => () => {
    if (lang === language) {
      return;
    }
    onChange(lang);
  }, [language, onChange]);

  const preparedLanguageList = useMemo(() => languageList.map(
    (lang: string) => {
      const nativeName = isoLanguages.getNativeName(lang);
      return {
        code: lang,
        // eslint-disable-next-line max-len
        fullLangName: `${lang.toLocaleUpperCase()} - ${nativeName.charAt(0).toLocaleUpperCase(lang) + nativeName.slice(1)}`,
      };
    },
  ), [languageList]);

  if (!languageList.length) {
    return null;
  }

  return (
    <Box className={clsx(classes.root, className)}>
      <DropdownMenu
        hideIcon={hideDropdownIcon || !showLabel}
        iconElement={dropdownIcon}
        activatorComponent={showLabel ? undefined : IconButton}
        triggerElement={(showLabel
          ? (
            <div className={clsx(!hideLanguageIcon && classes.lang)}>
              {!hideLanguageIcon && <LanguageIcon />}
              { showLabel && (
                <Typography variant="accentSmallCompact">
                  {capitalizeLabel
                    ? language.charAt(0).toUpperCase() + language.slice(1)
                    : language.toLocaleUpperCase()}
                </Typography>
              )}
            </div>
          )
          : (
            <LanguageIcon />
          )
        )}
        classes={
          clsx(classes.name, classes.enabled)
        }
        placement="bottom-end"
      >
        {preparedLanguageList.map(({ code, fullLangName }) => (
          <div key={code}>
            <MenuItem
              classes={{ value: classes.menuItemValue }}
              onClick={handleClick(code)}
            >
              <span className={classes.menuItem}>
                {fullLangName}
                {language === code && <DoneIcon />}
              </span>
            </MenuItem>
          </div>
        ))}
      </DropdownMenu>
    </Box>
  );
}
