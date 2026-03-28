import React from 'react';
import { ReactComponent } from '#web-components/components/Formio';
import get from 'lodash/get';
import isBoolean from 'lodash/isBoolean';
import CommonFormioComponent from '../CommonFormioComponent';
import { FormComponent, FormioComponentName } from '../../types';

import settingsForm from './CustomCheckboxSettings';
import CheckboxAdapter from './CheckboxAdapter';
import { COMPONENT_CLASSES, I18N_SEPARATOR } from '../../constants';

class CustomCheckbox extends CommonFormioComponent {
  static get builderInfo() {
    return {
      title: 'Checkbox',
      icon: 'th-list',
      group: 'basic',
      documentation: '',
      weight: 70,
      schema: CustomCheckbox.schema(),
    };
  }

  static schema() {
    return ReactComponent.schema({
      type: FormioComponentName.checkbox,
      inputType: 'checkbox',
      label: 'Checkbox',
      key: 'checkbox',
      dataGridLabel: true,
      labelPosition: 'right',
      value: '',
      name: '',
    });
  }

  static editForm = settingsForm;

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.checkbox);
    return super.attach(element);
  }

  get componentDefinition() {
    return this.component as FormComponent;
  }

  // eslint-disable-next-line class-methods-use-this
  get labelInfo() {
    return {
      hidden: true,
    };
  }

  // eslint-disable-next-line class-methods-use-this
  getValueAsString(value: boolean) {
    return value
      ? this.i18next.t(`customFormioComponents${I18N_SEPARATOR}checkbox${I18N_SEPARATOR}optionTrue`)
      : this.i18next.t(`customFormioComponents${I18N_SEPARATOR}checkbox${I18N_SEPARATOR}optionFalse`);
  }

  // eslint-disable-next-line class-methods-use-this
  get emptyValue() {
    return false;
  }

  get defaultValue() {
    const { name } = this.component;
    const value = name ? this.component[name] : this.getDefaultValue(this.component.defaultValue);

    return value || this.emptyValue;
  }

  getDefaultValue(defaultValue: unknown) {
    if (this.component.customDefaultValue && !this.options.preview) {
      return this.evaluate(
        this.component.customDefaultValue,
        { value: '' },
        'value',
      );
    }
    return defaultValue;
  }

  setValue = (value: unknown) => {
    if (value !== undefined && (this.visible || !this.component.clearOnHide)) {
      const changed = super.setValue(value);
      this.refresh();
      return changed;
    }
    return false;
  };

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      return isBoolean(value) || value === 'true';
    }
    return true;
  };

  renderReact = (ref: React.Ref<Element>) => {
    return (
      <CheckboxAdapter
        ref={ref}
        emptyValue={this.emptyValue}
        checkFormat={this.checkFormat}
        invalidComponentValueMessage={this.getInvalidComponentValueMessage}
        theme={this.root.options.theme}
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

export default CustomCheckbox;
