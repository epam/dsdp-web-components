import get from 'lodash/get';
import isString from 'lodash/isString';
import { ReactComponent } from '#web-components/components/Formio';
import React from 'react';

import { FormComponent, FormioComponentName } from '#web-components/components/Form/types';

import CommonFormioComponent from '../CommonFormioComponent';
import TextAreaAdapter from './TextAreaAdapter';
import settingsForm from './CustomTextAreaSettings';
import { COMPONENT_CLASSES } from '../../constants';

class CustomTextArea extends CommonFormioComponent {
  static schema() {
    return ReactComponent.schema({
      type: FormioComponentName.textarea,
      label: 'Text Area',
      key: 'textArea',
      rows: 3,
      wysiwyg: false,
      editor: '',
      fixedSize: true,
      inputFormat: 'html',
      validate: {
      },
    });
  }

  static get builderInfo() {
    return {
      title: 'Text Area',
      group: 'basic',
      icon: 'font',
      documentation: '/userguide/#textarea',
      weight: 20,
      schema: CustomTextArea.schema(),
    };
  }

  static editForm = settingsForm;

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.textarea);
    return super.attach(element);
  }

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
      <TextAreaAdapter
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

export default CustomTextArea;
