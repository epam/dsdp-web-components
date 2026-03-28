import { DateTime } from 'luxon';
import get from 'lodash/get';
import { format as dateFnsFormat } from 'date-fns';
import { enUS, az } from 'date-fns/locale';
import { ListItem } from '#web-components/types/table';
import { DatePickerLocales } from 'components/Form/types';

const localeMap: Record<string, Locale> = {
  en: enUS,
  az,
};

export const formatLocalizedDate = (
  dateString: string | Date,
  locale: string,
  formatStr = 'MMMM d, yyyy',
): string => {
  if (!dateString) return '';
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (Number.isNaN(date.getTime())) return '';
  const dateFnsLocale = localeMap[locale] || enUS;
  return dateFnsFormat(date, formatStr, { locale: dateFnsLocale });
};

export const formatLocalizedTime = (
  dateString: string | Date,
  locale: string,
  formatStr = 'HH:mm',
): string => {
  if (!dateString) return '';
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (Number.isNaN(date.getTime())) return '';
  const dateFnsLocale = localeMap[locale] || enUS;
  return dateFnsFormat(date, formatStr, { locale: dateFnsLocale });
};

export const formatUTCDateTime = (dateTime: string, locale?: string) => {
  if (dateTime) {
    const format = locale === 'en' ? 'MM/d/yyyy hh:mm a' : 'dd.MM.yyyy HH:mm';
    return DateTime.fromISO(dateTime, { zone: 'utc' }).toLocal().toFormat(format);
  }
  return '';
};

export const formatDateTimeToISO = (dateTime: string) => {
  return DateTime.fromISO(dateTime, { zone: 'utc' }).toISO();
};

export const getDateFromDateTime = (dateTime: string) => {
  return DateTime.fromISO(dateTime).toFormat('yyyy-MM-dd');
};

export const dateTimeFormatter = (listItem: ListItem, property: string, locale?: string) => {
  return formatUTCDateTime(get(listItem, property), locale);
};

export const createTimeString = (seconds: number, settings: {
  locale: string,
  showMinutes?: boolean,
  showSeconds?: boolean,
}) => {
  return (
    `${settings.showMinutes && (seconds / 60) > 1
      ? Intl.NumberFormat(settings.locale, {
        style: 'unit',
        unit: 'minute',
        unitDisplay: 'long',
      }).format(Math.floor(seconds / 60))
      : ''
    } ${settings.showSeconds && seconds % 60 !== 0
      ? Intl.NumberFormat(settings.locale, {
        style: 'unit',
        unit: 'second',
        unitDisplay: 'long',
      }).format(Math.floor(seconds % 60))
      : ''
    }`
  );
};

export const timeConvert = (num: number) => {
  if (num < 0) {
    return '00:00';
  }
  const minutes = Math.floor(num / 60);
  const seconds = num % 60;
  return `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
};

export const getLocaleDayPeriodRegexp = (locale: DatePickerLocales) => {
  const periodRegexpMap = {
    uk: [/[ДП]/, /П/],
    en: [/[AP]/, /M/],
  };
  return periodRegexpMap[locale as keyof typeof periodRegexpMap];
};
