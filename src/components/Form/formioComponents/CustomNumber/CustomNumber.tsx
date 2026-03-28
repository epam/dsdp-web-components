import React from 'react';
import { ReactComponent } from '#web-components/components/Formio';
import get from 'lodash/get';
import isNumber from 'lodash/isNumber';
import isNull from 'lodash/isNull';
import { FormioComponentName, NumberComponent } from '#web-components/components/Form/types';
import CommonFormioComponent from '../CommonFormioComponent';
import NumberAdapter from './NumberAdapter';
import settingsForm from './CustomNumberSettings';
import { COMPONENT_CLASSES } from '../../constants';

class CustomNumber extends CommonFormioComponent {
  static schema() {
    return ReactComponent.schema({
      label: 'Number',
      key: 'number',
      type: FormioComponentName.number,
      mask: false,
      inputType: 'number',
      inputFormat: 'plain',
      tableView: true,
      spellcheck: true,
      truncateMultipleSpaces: false,
      validate: {
        min: undefined,
        max: undefined,
        step: 'any',
        integer: '',
        minLength: undefined,
        maxLength: undefined,
        pattern: '',
      // TODO: check step option in formiojs sources
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
    });
  }

  static get builderInfo() {
    return {
      title: 'Number',
      icon: 'hashtag',
      group: 'basic',
      documentation: '/userguide/#number',
      weight: 0,
      schema: CustomNumber.schema(),
    };
  }

  static editForm = settingsForm;

  get componentDefinition() {
    return this.component as NumberComponent;
  }

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.number);
    return super.attach(element);
  }

  init = () => {
    this.validators = this.validators.concat(['min', 'max']);
    return super.init();
  };

  // eslint-disable-next-line class-methods-use-this
  get emptyValue() {
    return null;
  }

  getValueAsString = (value: number | string) => {
    const { delimiter, decimalLimit, requireDecimal } = this.componentDefinition;

    return value.toLocaleString('uk-UA', {
      useGrouping: delimiter,
      maximumFractionDigits: decimalLimit,
      minimumFractionDigits: requireDecimal ? decimalLimit : undefined,
    });
  };

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      return isNumber(value) || isNull(value);
    }
    return true;
  };

  renderReact = (ref: React.Ref<Element>) => {
    return (
      <NumberAdapter
        ref={ref}
        emptyValue={this.emptyValue}
        checkFormat={this.checkFormat}
        invalidComponentValueMessage={this.getInvalidComponentValueMessage}
        theme={this.root.options.theme}
        component={this.componentDefinition}
        name={get(this, 'info.attr.name')}
        value={this.dataValue}
        onChange={this.updateValue}
        onBlur={this.handleOnBlure}
        error={this.error}
        disabled={this.disabled}
        i18n={this.options.i18next}
      />
    );
  };
}

export default CustomNumber;
