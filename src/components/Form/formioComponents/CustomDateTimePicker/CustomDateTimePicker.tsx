import { ReactComponent } from '#web-components/components/Formio';
import get from 'lodash/get';
import isNumber from 'lodash/isNumber';
import { DateTime } from 'luxon';
import isString from 'lodash/isString';
import React from 'react';
import { isEqual, isNil } from 'lodash';

import { DateTimeComponent, FormioComponentName } from '#web-components/components/Form/types';

import CommonFormioComponent from '../CommonFormioComponent';
import DateTimePickerAdapter from './DateTimePickerAdapter';
import settingsForm from './CustomDateTimePickerSettings';
import { COMPONENT_CLASSES, I18N_SEPARATOR } from '../../constants';

class CustomDateTimePicker extends CommonFormioComponent {
  static readonly editForm = settingsForm;

  static get builderInfo() {
    return {
      title: 'Date / Time',
      icon: 'calendar',
      group: 'advanced',
      documentation: '/userguide/#datetime',
      weight: 40,
      schema: CustomDateTimePicker.schema(),
    };
  }

  get componentDefinition() {
    return this.component as DateTimeComponent;
  }

  // eslint-disable-next-line class-methods-use-this
  get emptyValue() {
    return '';
  }

  static schema() {
    return ReactComponent.schema({
      label: 'Date / Time',
      key: 'dateTime',
      type: FormioComponentName.datetime,
      format: 'yyyy-MM-dd',
      useLocaleSettings: false,
      allowInput: true,
      enableDate: true,
      enableTime: false,
      defaultValue: '',
      defaultDate: '',
      displayInTimezone: 'viewer',
      timezone: '',
      datepickerMode: 'day',
      datePicker: {
        showWeeks: true,
        startingDay: 0,
        initDate: '',
        minMode: 'day',
        maxMode: 'year',
        yearRows: 4,
        yearColumns: 5,
        minDate: null,
        maxDate: null,
      },
      timePicker: {
        hourStep: 1,
        minuteStep: 1,
        showMeridian: false,
        readonlyInput: false,
        mousewheel: true,
        arrowkeys: true,
      },
      customOptions: {},
    });
  }

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.datetime);
    return super.attach(element);
  }

  checkDateDisabled = (date?: string) => {
    return !this.dateFilterFn(date);
  };

  private readonly dateFilterFn = (date?: string) => {
    const component = this.componentDefinition;
    const maxDate = component.datePicker?.maxDate;
    const minDate = component.datePicker?.minDate;

    const dateObj = date ? DateTime.fromISO(date).toJSDate() : null;
    const dayNumber = dateObj?.getDay() as number;

    if (component.datePicker?.disableFunction) {
      return this.evaluate(`return ${component.datePicker.disableFunction}`, {
        date: dateObj,
      }, false);
    }

    if (component.datePicker?.disableWeekdays) {
      return isNumber(dayNumber) && (dayNumber > 0 && dayNumber < 6);
    }

    if (component.datePicker?.disableWeekends) {
      return isNumber(dayNumber) && (dayNumber === 0 || dayNumber === 6);
    }

    if (date && maxDate) {
      return DateTime.fromISO(maxDate).startOf('day') < DateTime.fromISO(date).startOf('day');
    }

    if (date && minDate) {
      return DateTime.fromISO(minDate).startOf('day') > DateTime.fromISO(date).startOf('day');
    }

    return false;
  };

  /*
    this method allows manual override of Calculated Value
    from formio.js v.4.14.1 source: src/components/_classes/component/Component.js
  */
  doValueCalculation(dataValue: unknown, data: unknown, row: unknown, flags: Record<string, unknown>) {
    // If data was calculated in a submission and the editing mode is on, skip calculating
    if (!flags.fromSubmission || !this.component.persistent) {
      return this.evaluate(this.component.calculateValue, {
        value: dataValue,
        data,
        row: row || this.data,
      }, 'value');
    }

    return dataValue;
  }

  private shouldPerformAnotherPass(
    firstPass: boolean,
    changed: boolean,
    calculationChanged: boolean,
    dataValue: unknown,
  ): boolean {
    return firstPass && changed && calculationChanged && !this.isEmpty(dataValue);
  }

  private shouldSkipCalculation(flags: Record<string, unknown>, shouldBeCleared: boolean): boolean {
    return (
      shouldBeCleared
      || flags.dataSourceInitialLoading
      || (this.options.readOnly && !this.options.pdf)
      || !(this.component.calculateValue || this.component.calculateValueVariable)
      || (this.options.server && !this.component.calculateServer)
    );
  }

  private shouldSkipPersistentValue(flags:Record<string, unknown>) {
    return flags.fromSubmission && this.component.persistent === true;
  }

  /*
    this method allows manual override of Calculated Value
    from formio.js v.4.14.1 source: src/components/_classes/component/Component.js
  */
  calculateComponentValue(data: unknown, flags: Record<string, unknown>, row: unknown) {
    // If no calculated value or
    // hidden and set to clearOnHide (Don't calculate a value for a hidden field set to clear when hidden)
    const { hidden, clearOnHide } = this.component;
    const shouldBeCleared = clearOnHide && !this.rootPristine && (!this.visible || hidden);

    // Handle all cases when calculated values should not fire.
    if (this.shouldSkipCalculation(flags, shouldBeCleared)) {
      return false;
    }

    const { dataValue } = this;

    // Calculate the new value.
    let calculatedValue = this.doValueCalculation(dataValue, data, row, flags);

    if (isNil(calculatedValue)) {
      calculatedValue = this.emptyValue;
    }

    const changed = !isEqual(dataValue, calculatedValue);

    if (changed) {
      // eslint-disable-next-line no-param-reassign
      flags.triggeredComponentId = this.id;
      return this.setValue(calculatedValue, flags);
    }

    // Do not override calculations on server if they have calculateServer set.
    if (!this.component.allowCalculateOverride) {
      return false;
    }

    const firstPass = (this.calculatedValue === undefined);

    if (firstPass) {
      this.calculatedValue = null;
    }
    const newCalculatedValue = this.normalizeValue(this.convertNumberOrBoolToString(calculatedValue));
    const previousCalculatedValue = this.normalizeValue(this.convertNumberOrBoolToString(this.calculatedValue));
    const calculationChanged = !isEqual(previousCalculatedValue, newCalculatedValue);
    const previousChanged = !isEqual(dataValue, previousCalculatedValue);

    if (calculationChanged && previousChanged && !firstPass) {
      return false;
    }

    // Check to ensure that the calculated value is different than the previously calculated value.
    if (previousCalculatedValue && previousChanged && !calculationChanged) {
      return false;
    }

    if (flags.isReordered || !calculationChanged) {
      return false;
    }

    if (this.shouldSkipPersistentValue(flags)) {
      // If we set value from submission and it differs from calculated one, set the calculated value to prevent
      // overriding dataValue in the next pass
      this.calculatedValue = calculatedValue;
      return false;
    }

    // If this is the firstPass, and the dataValue is different than to the calculatedValue.
    if (this.shouldPerformAnotherPass(firstPass, changed, calculationChanged, dataValue)) {
      // Return that we have a change so it will perform another pass.
      return true;
    }

    this.calculatedValue = calculatedValue;
    return false;
  }

  getValueAsString(value: string | null) {
    const date = DateTime.fromISO(value || '');

    if (!value) {
      return '';
    }

    const locale = this.options.i18n.lng === 'ua' ? 'uk' : this.options.i18n.lng;

    return date.isValid
      ? date.toFormat(this.component.format, { locale })
      : this.t(`customFormioComponents${I18N_SEPARATOR}dateTime${I18N_SEPARATOR}invalidDate`);
  }

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      return isString(value);
    }
    return true;
  };

  renderReact = (ref: React.Ref<Element>) => {
    return (
      <DateTimePickerAdapter
        ref={ref}
        emptyValue={this.emptyValue}
        checkFormat={this.checkFormat}
        invalidComponentValueMessage={this.getInvalidComponentValueMessage}
        theme={this.root.options.theme}
        component={this.componentDefinition}
        name={get(this, 'info.attr.name')}
        value={this.dataValue}
        onChange={this.updateValue}
        checkDateDisabled={this.checkDateDisabled}
        error={this.error}
        disabled={this.disabled}
        locale={this.options.language}
        i18n={this.options.i18next}
      />
    );
  };
}

export default CustomDateTimePicker;
