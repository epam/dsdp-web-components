import { ReactComponent } from '#web-components/components/Formio';
import get from 'lodash/get';
import isString from 'lodash/isString';
import find from 'lodash/find';
import React from 'react';

import { FormComponent, FormioComponentName } from '#web-components/components/Form/types';
import CommonFormioComponent from '../CommonFormioComponent';
import RadioAdapter from './RadioAdapter';
import settingsForm from './CustomRadioSettings';
import { COMPONENT_CLASSES } from '../../constants';

class CustomRadio extends CommonFormioComponent {
  static get builderInfo() {
    return {
      title: 'Radio',
      icon: 'dot-circle-o',
      group: 'basic',
      documentation: '',
      weight: 80,
      schema: CustomRadio.schema(),
    };
  }

  static schema() {
    return ReactComponent.schema({
      type: FormioComponentName.radio,
      inputType: 'radio',
      label: 'Radio',
      key: 'radio',
      values: [{ label: '', value: '' }],
      validate: {
        onlyAvailableItems: false,
      // TODO: check this option in formiojs sources
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
      fieldSet: false,
    });
  }

  static editForm = settingsForm;

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.radio);
    return super.attach(element);
  }

  getValueAsString = (value?: string | boolean) => {
    if (value === null || value === undefined) {
      return '';
    }
    const normalizedValue = String(value);
    const option = find(this.component.values, (v) => v.value === normalizedValue);

    return get(option, 'label', '');
  };

  get componentDefinition() {
    return this.component as FormComponent;
  }

  // eslint-disable-next-line class-methods-use-this
  get emptyValue() {
    return '';
  }

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      return isString(value);
    }
    return true;
  };

  renderReact = (ref: React.Ref<Element>) => {
    return (
      <RadioAdapter
        emptyValue={this.emptyValue}
        checkFormat={this.checkFormat}
        invalidComponentValueMessage={this.getInvalidComponentValueMessage}
        theme={this.root.options.theme}
        ref={ref}
        component={this.componentDefinition}
        name={get(this, 'info.attr.name')}
        value={this.dataValue}
        onChange={this.updateValue}
        error={this.error}
        disabled={this.disabled}
        i18n={this.options.i18next}
      />
    );
  };
}

export default CustomRadio;
