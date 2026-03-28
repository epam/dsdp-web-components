import {
  vi, describe, it, expect, beforeEach,
} from 'vitest';
import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen, waitFor } from '#shared/utils/testUtils';
import CustomDateTimePicker from '../CustomDateTimePicker';

Formio.use(FormioModule);

describe('CustomDateTimePicker', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('static methods', () => {
    it('should return correct schema', () => {
      const schema = CustomDateTimePicker.schema();
      expect(schema.label).toBe('Date / Time');
      expect(schema.key).toBe('dateTime');
      expect(schema.type).toBe('datetime');
      expect(schema.format).toBe('yyyy-MM-dd');
      expect(schema.enableDate).toBe(true);
      expect(schema.enableTime).toBe(false);
    });

    it('should return builder info', () => {
      const { builderInfo } = CustomDateTimePicker;
      expect(builderInfo.title).toBe('Date / Time');
      expect(builderInfo.icon).toBe('calendar');
      expect(builderInfo.group).toBe('advanced');
      expect(builderInfo.weight).toBe(40);
    });

    it('should have editForm', () => {
      expect(CustomDateTimePicker.editForm).toBeDefined();
    });
  });

  describe('emptyValue', () => {
    it('should return empty string', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
      }, {}, {});
      expect(component.emptyValue).toBe('');
    });
  });

  describe('checkFormat', () => {
    it('should return true when isEnableDataValuesValidation is false', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        isEnableDataValuesValidation: false,
      }, {}, {});
      expect(component.checkFormat(123)).toBe(true);
    });

    it('should return true for string when isEnableDataValuesValidation is true', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        isEnableDataValuesValidation: true,
      }, {}, {});
      expect(component.checkFormat('2024-01-01')).toBe(true);
    });

    it('should return false for non-string when isEnableDataValuesValidation is true', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        isEnableDataValuesValidation: true,
      }, {}, {});
      expect(component.checkFormat(123)).toBe(false);
    });
  });

  describe('checkDateDisabled', () => {
    it('should return false for disabled weekends', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {
          disableWeekends: true,
        },
      }, {}, {});

      // Sunday (2024-01-07)
      expect(component.checkDateDisabled('2024-01-07')).toBe(false);
      // Saturday (2024-01-06)
      expect(component.checkDateDisabled('2024-01-06')).toBe(false);
      // Monday (2024-01-08)
      expect(component.checkDateDisabled('2024-01-08')).toBe(true);
    });

    it('should return false for disabled weekdays', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {
          disableWeekdays: true,
        },
      }, {}, {});

      // Monday (2024-01-08)
      expect(component.checkDateDisabled('2024-01-08')).toBe(false);
      // Sunday (2024-01-07)
      expect(component.checkDateDisabled('2024-01-07')).toBe(true);
    });

    it('should return false for dates after maxDate', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {
          maxDate: '2024-01-10',
        },
      }, {}, {});

      expect(component.checkDateDisabled('2024-01-11')).toBe(false);
      expect(component.checkDateDisabled('2024-01-10')).toBe(true);
      expect(component.checkDateDisabled('2024-01-09')).toBe(true);
    });

    it('should return false for dates before minDate', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {
          minDate: '2024-01-10',
        },
      }, {}, {});

      expect(component.checkDateDisabled('2024-01-09')).toBe(false);
      expect(component.checkDateDisabled('2024-01-10')).toBe(true);
      expect(component.checkDateDisabled('2024-01-11')).toBe(true);
    });

    it('should use disableFunction when provided', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {
          disableFunction: 'date.getDate() > 15',
        },
      }, {}, {});

      component.evaluate = vi.fn().mockReturnValue(true);

      component.checkDateDisabled('2024-01-20');

      expect(component.evaluate).toHaveBeenCalledWith(
        'return date.getDate() > 15',
        expect.objectContaining({
          date: expect.any(Date),
        }),
        false,
      );
    });

    it('should return true when no date is provided', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        datePicker: {},
      }, {}, {});

      expect(component.checkDateDisabled()).toBe(true);
    });
  });

  describe('getValueAsString', () => {
    it('should format valid date', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        format: 'yyyy-MM-dd',
      }, {
        i18n: { lng: 'en' },
      }, {});

      component.t = vi.fn();

      const result = component.getValueAsString('2024-01-15');
      expect(result).toBe('2024-01-15');
    });

    it('should return empty string for null value', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        format: 'yyyy-MM-dd',
      }, {
        i18n: { lng: 'en' },
      }, {});

      const result = component.getValueAsString(null);
      expect(result).toBe('');
    });

    it('should return invalid date message for invalid date', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        format: 'yyyy-MM-dd',
      }, {
        i18n: { lng: 'en' },
      }, {});

      component.t = vi.fn().mockReturnValue('Invalid date');

      const result = component.getValueAsString('invalid-date');
      expect(result).toBe('Invalid date');
      expect(component.t).toHaveBeenCalledWith('customFormioComponents.|.dateTime.|.invalidDate');
    });

    it('should use uk locale for ua language', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        format: 'dd MMMM yyyy',
      }, {
        i18n: { lng: 'ua' },
      }, {});

      component.t = vi.fn();

      const result = component.getValueAsString('2024-01-15');
      // Luxon should use 'uk' locale for Ukrainian
      expect(result).toContain('2024');
    });
  });

  describe('calculateComponentValue', () => {
    it('should return false when readOnly is true', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
      }, {
        readOnly: true,
      }, {});

      const result = component.calculateComponentValue({}, {}, {});
      expect(result).toBe(false);
    });

    it('should return false when no calculateValue is set', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
      }, {}, {});

      const result = component.calculateComponentValue({}, {}, {});
      expect(result).toBe(false);
    });

    it('should return false when dataSourceInitialLoading flag is set', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
      }, {}, {});

      const result = component.calculateComponentValue({}, { dataSourceInitialLoading: true }, {});
      expect(result).toBe(false);
    });

    it('should calculate value and set it when changed', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
      }, {}, {});

      component.dataValue = '2023-01-01';
      component.evaluate = vi.fn().mockReturnValue('2024-01-01');
      component.setValue = vi.fn().mockReturnValue(true);
      component.normalizeValue = vi.fn((val) => val);
      component.convertNumberOrBoolToString = vi.fn((val) => val);
      component.isEmpty = vi.fn().mockReturnValue(false);

      const flags = {};
      const result = component.calculateComponentValue({}, flags, {});

      expect(result).toBe(true);
      expect(flags).toHaveProperty('triggeredComponentId', component.id);
    });

    it('should handle allowCalculateOverride', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
        allowCalculateOverride: true,
      }, {}, {});

      component.dataValue = '2024-01-01';
      component.calculatedValue = undefined;
      component.evaluate = vi.fn().mockReturnValue('2024-01-01');
      component.normalizeValue = vi.fn((val) => val);
      component.convertNumberOrBoolToString = vi.fn((val) => val);
      component.isEmpty = vi.fn().mockReturnValue(false);

      const result = component.calculateComponentValue({}, {}, {});

      expect(component.calculatedValue).toBe('2024-01-01');
      expect(result).toBe(false);
    });

    it('should handle fromSubmission flag with persistent component', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
        allowCalculateOverride: true,
        persistent: true,
      }, {}, {});

      component.dataValue = '2023-01-01';
      component.calculatedValue = '2022-01-01';
      component.evaluate = vi.fn().mockReturnValue('2024-01-01');
      component.normalizeValue = vi.fn((val) => val);
      component.convertNumberOrBoolToString = vi.fn((val) => val);
      component.isEmpty = vi.fn().mockReturnValue(false);

      const result = component.calculateComponentValue({}, { fromSubmission: true }, {});

      expect(component.calculatedValue).toBe('2022-01-01');
      expect(result).toBe(false);
    });
  });

  describe('doValueCalculation', () => {
    it('should evaluate calculateValue when not from submission', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
      }, {}, {});

      component.evaluate = vi.fn().mockReturnValue('2024-01-01');

      const result = component.doValueCalculation('', {}, {}, {});

      expect(component.evaluate).toHaveBeenCalledWith(
        'value = "2024-01-01"',
        expect.objectContaining({
          value: '',
          data: {},
          row: {},
        }),
        'value',
      );
      expect(result).toBe('2024-01-01');
    });

    it('should return dataValue when fromSubmission and persistent', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
        calculateValue: 'value = "2024-01-01"',
        persistent: true,
      }, {}, {});

      component.evaluate = vi.fn();

      const result = component.doValueCalculation('2023-01-01', {}, {}, { fromSubmission: true });

      expect(component.evaluate).not.toHaveBeenCalled();
      expect(result).toBe('2023-01-01');
    });
  });

  describe('attach', () => {
    it('should add datetime class to element', () => {
      const component = new CustomDateTimePicker({
        type: 'datetimeLatest',
        key: 'test',
      }, {}, {});

      const element = document.createElement('div');
      component.attach(element);

      expect(element.classList.contains('mdtuddm-datetime')).toBe(true);
    });
  });

  describe('Form integration', () => {
    const createDateTimeComponent = (overrides = {}) => ({
      label: 'Date / Time',
      tableView: false,
      enableDate: true,
      enableTime: false,
      format: 'yyyy-MM-dd',
      datePicker: {
        disableWeekends: false,
        disableWeekdays: false,
      },
      key: 'datetimeField',
      type: 'datetimeLatest',
      input: true,
      ...overrides,
    });

    it('should render with description', async () => {
      const component = createDateTimeComponent({
        description: 'Please select a date',
      });

      render(
        <Form
          onSubmit={vi.fn()}
          language="en"
          components={[component] as unknown as FormComponent[]}
          i18n={{
            bundle: {},
            t: (key: string | undefined): string => `${key}`,
            language: 'en',
          }}
        />,
      );

      await waitFor(() => {
        expect(screen.getByText('Please select a date')).toBeInTheDocument();
      });
    });
  });
});
