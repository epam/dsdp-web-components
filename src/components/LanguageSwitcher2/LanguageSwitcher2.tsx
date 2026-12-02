import React from 'react';
import BaseLanguageSwitcher from '#web-components/components/LanguageSwitcher';

type LanguageSwitcherProps = {
  language: string;
  languageList: string[];
  onChange: (lang: string) => void;
  className?: string;
};

export default function LanguageSwitcher2({
  language, languageList, onChange, className,
}: Readonly<LanguageSwitcherProps>) {
  return (
    <BaseLanguageSwitcher
      language={language}
      languageList={languageList}
      onChange={onChange}
      hideDropdownIcon
      className={className}
    />
  );
}
