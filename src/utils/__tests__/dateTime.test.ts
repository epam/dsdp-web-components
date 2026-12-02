import {
  describe, it, expect, afterEach,
} from 'vitest';
import { Settings } from 'luxon';
import {
  formatUTCDateTime,
  formatDateTimeToISO,
  formatLocalizedDate,
  formatLocalizedTime,
  createTimeString,
  timeConvert,
  dateTimeFormatter,
  getDateFromDateTime,
  getLocaleDayPeriodRegexp,
} from '../dateTime';

describe('dateTimeUtils', () => {
  const originalZone = Settings.defaultZoneName;

  afterEach(() => {
    Settings.defaultZoneName = originalZone;
  });

  describe('formatUTCDateTime', () => {
    it('should return correct format from UTC', () => {
      Settings.defaultZoneName = 'UTC+6';
      expect(formatUTCDateTime('2020-11-30T11:14:49')).toEqual('30.11.2020 17:14');
    });

    it('should return empty string for falsy input', () => {
      expect(formatUTCDateTime('')).toEqual('');
    });

    it('should respect en locale format', () => {
      Settings.defaultZoneName = 'UTC+2';
      expect(formatUTCDateTime('2021-01-01T00:00:00', 'en')).toEqual('01/1/2021 02:00 AM');
    });
  });

  describe('formatLocalizedDate', () => {
    it('formats a date string with the default format and en locale', () => {
      expect(formatLocalizedDate('2024-07-15T00:00:00', 'en')).toEqual('July 15, 2024');
    });

    it('formats a Date instance', () => {
      expect(formatLocalizedDate(new Date(2024, 6, 15), 'en')).toEqual('July 15, 2024');
    });

    it('formats with the az locale', () => {
      expect(formatLocalizedDate('2024-07-15T00:00:00', 'az')).toContain('15');
    });

    it('falls back to en for an unknown locale', () => {
      expect(formatLocalizedDate('2024-07-15T00:00:00', 'xx')).toEqual('July 15, 2024');
    });

    it('supports a custom format string', () => {
      expect(formatLocalizedDate('2024-07-15T00:00:00', 'en', 'yyyy/MM/dd')).toEqual('2024/07/15');
    });

    it('returns empty string for falsy or invalid input', () => {
      expect(formatLocalizedDate('', 'en')).toEqual('');
      expect(formatLocalizedDate('not-a-date', 'en')).toEqual('');
    });
  });

  describe('formatLocalizedTime', () => {
    it('formats a time with the default format', () => {
      expect(formatLocalizedTime('2024-07-15T09:05:00', 'en')).toEqual('09:05');
    });

    it('formats a Date instance with a custom format', () => {
      expect(formatLocalizedTime(new Date(2024, 6, 15, 18, 30), 'en', 'HH-mm')).toEqual('18-30');
    });

    it('returns empty string for falsy or invalid input', () => {
      expect(formatLocalizedTime('', 'en')).toEqual('');
      expect(formatLocalizedTime('nope', 'az')).toEqual('');
    });
  });

  describe('formatDateTimeToISO', () => {
    it('should format to ISO in UTC', () => {
      expect(formatDateTimeToISO('2021-03-12T12:00:00+02:00')).toEqual('2021-03-12T10:00:00.000Z');
    });
  });

  describe('getDateFromDateTime', () => {
    it('should extract date part in yyyy-MM-dd', () => {
      expect(getDateFromDateTime('2024-07-15T08:09:10.000Z')).toEqual('2024-07-15');
    });
  });

  describe('dateTimeFormatter', () => {
    it('should format from object property path', () => {
      Settings.defaultZoneName = 'UTC+3';
      const listItem = { nested: { created: '2022-12-31T21:00:00Z' } };
      expect(dateTimeFormatter(listItem as any, 'nested.created')).toEqual('01.01.2023 00:00');
    });
  });

  describe('createTimeString', () => {
    it('should create localized time string', () => {
      expect(createTimeString(62, {
        showMinutes: true,
        showSeconds: true,
        locale: 'en',
      })).toEqual('1 minute 2 seconds');
    });

    it('should omit minutes or seconds when flags are false', () => {
      expect(createTimeString(120, {
        showMinutes: true,
        showSeconds: false,
        locale: 'en',
      }).trim()).toEqual('2 minutes');

      expect(createTimeString(5, {
        showMinutes: false,
        showSeconds: true,
        locale: 'en',
      }).trim()).toEqual('5 seconds');
    });

    it('should return empty when both flags are false', () => {
      expect(createTimeString(0, {
        showMinutes: false,
        showSeconds: false,
        locale: 'en',
      }).trim()).toEqual('');
    });
  });

  describe('timeConvert', () => {
    it('should convert number to minutes:seconds', () => {
      expect(timeConvert(3 * 60)).toEqual('03:00');
      expect(timeConvert(100 * 60)).toEqual('100:00');
      expect(timeConvert(10)).toEqual('00:10');
      expect(timeConvert(1)).toEqual('00:01');
      expect(timeConvert(0)).toEqual('00:00');
      expect(timeConvert(-10)).toEqual('00:00');
    });
  });

  describe('getLocaleDayPeriodRegexp', () => {
    it('should return regexps for uk locale', () => {
      const [first, second] = getLocaleDayPeriodRegexp('uk');
      expect('ДП'.match(first)).toBeTruthy();
      expect('П'.match(second)).toBeTruthy();
    });

    it('should return regexps for en locale', () => {
      const [first, second] = getLocaleDayPeriodRegexp('en');
      expect('AM'.match(first)).toBeTruthy();
      expect('M'.match(second)).toBeTruthy();
    });
  });
});
