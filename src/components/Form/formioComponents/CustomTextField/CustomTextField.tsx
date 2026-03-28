import { ReactComponent } from '#web-components/components/Formio';
import get from 'lodash/get';
import isString from 'lodash/isString';
import React from 'react';

import { FormComponent, FormioComponentName } from '#web-components/components/Form/types';

import CommonFormioComponent from '../CommonFormioComponent';
import TextFieldAdapter from './TextFieldAdapter';
import settingsForm from './CustomTextFieldSettings';
import { COMPONENT_CLASSES } from '../../constants';

class CustomTextField extends CommonFormioComponent {
  static schema() {
    return ReactComponent.schema({
      label: 'Text Field',
      key: 'textField',
      type: FormioComponentName.textfield,
      mask: false,
      inputType: 'text',
      inputFormat: 'plain',
      inputMask: '',
      displayMask: '',
      tableView: true,
      spellcheck: true,
      truncateMultipleSpaces: false,
      validate: {
        pattern: '',
      },
    });
  }

  static get builderInfo() {
    return {
      title: 'Text Field',
      icon: 'terminal',
      group: 'basic',
      documentation: '/userguide/#textfield',
      weight: 0,
      schema: CustomTextField.schema(),
    };
  }

  static editForm = settingsForm;

  get componentDefinition() {
    return this.component as FormComponent;
  }

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.textfield);
    return super.attach(element);
  }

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
      <TextFieldAdapter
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

export default CustomTextField;
