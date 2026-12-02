import { DECIMAL_SEPARATOR, THOUSANDS_SEPARATOR } from './inputConstants';

export const parseValueToNumber = (inputValue: string) => {
  if (!inputValue) {
    return null;
  }
  const inputValueReplaced = inputValue.replace(DECIMAL_SEPARATOR, '.');
  return Number.parseFloat(inputValueReplaced.split(THOUSANDS_SEPARATOR).join(''));
};
