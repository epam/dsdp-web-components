import React, { useCallback, useMemo } from 'react';
import {
  Box, Theme, makeStyles, useMediaQuery,
} from '@material-ui/core';
import DoneIcon from '@material-ui/icons/Done';
import LanguageIcon from '@material-ui/icons/Language';
import isoLanguages from 'iso-639-1';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import DropdownMenu from '#web-components/components/DropdownMenu';
import Typography from '#web-components/components/Typography';
import clsx from 'clsx';
import IconButton from '#web-components/components/IconButton';
import styles from './LanguageSwitcher.styles';

const useStyles = makeStyles(styles, { name: 'LanguageSwitcher' });

type LanguageSwitcherProps = {
  language: string,
  languageList: string[],
  onChange: (lang: string) => void,
  hideDropdownIcon?: boolean,
  capitalizeLabel?: boolean,
};

export default function LanguageSwitcher({
  language, languageList, onChange, hideDropdownIcon, capitalizeLabel,
}: Readonly<LanguageSwitcherProps>) {
  const classes = useStyles();
  const higherThanTabletL = useMediaQuery((theme: Theme) => theme.breakpoints.up('desktopS'));

  const handleClick = useCallback((lang: string) => () => {
    if (lang === language) {
      return;
    }
    onChange(lang);
  }, [language, onChange]);

  const preparedLanguageList = useMemo(() => languageList.map(
    (lang: string) => ({
      code: lang,
      fullLangName: `${lang.toLocaleUpperCase()} - ${isoLanguages.getNativeName(lang)}`,
    }),
  ), [languageList]);

  if (!languageList.length) {
    return null;
  }

  return (
    <Box className={classes.root}>
      <DropdownMenu
        hideIcon={hideDropdownIcon || !higherThanTabletL}
        activatorComponent={higherThanTabletL ? undefined : IconButton}
        triggerElement={(higherThanTabletL
          ? (
            <div className={classes.lang}>
              <LanguageIcon />
              { higherThanTabletL && (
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
