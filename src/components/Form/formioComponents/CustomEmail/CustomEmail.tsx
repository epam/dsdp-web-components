import get from 'lodash/get';
import isString from 'lodash/isString';
import React from 'react';
import { ReactComponent } from '#web-components/components/Formio';

import { FormComponent, FormioComponentName } from '#web-components/components/Form/types';
import CommonFormioComponent from '../CommonFormioComponent';
import EmailAdapter from './EmailAdapter';
import settingsForm from './CustomEmailSettings';
import { COMPONENT_CLASSES } from '../../constants';

class CustomEmail extends CommonFormioComponent {
  static schema() {
    return ReactComponent.schema({
      type: FormioComponentName.email,
      label: 'Email',
      key: 'email',
      inputType: 'email',
      kickbox: {
        enabled: false,
      },
    });
  }

  static get builderInfo() {
    return {
      title: 'Email',
      group: 'advanced',
      icon: 'at',
      documentation: '/userguide/#email',
      weight: 10,
      schema: CustomEmail.schema(),
    };
  }

  static editForm = settingsForm;

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.email);
    return super.attach(element);
  }

  init = () => {
    this.validators.push('email');
    return super.init();
  };

  get componentDefinition() {
    return this.component as FormComponent;
  }

  // eslint-disable-next-line class-methods-use-this
  get emptyValue() {
    return '';
  }

  checkMailBlackList = (email: string) => {
    if (!this.checkFormat(email)) {
      return true;
    }
    const emailSplitted = email?.split('@');
    const emailHost = emailSplitted?.length ? (emailSplitted[1] ?? '').toLowerCase() : '';
    const blackList = (this.options?.blackList ?? []).map((d: string) => (d ?? '').toLowerCase());
    return blackList.includes(emailHost);
  };

  checkComponentValidity(data: Record<string, unknown>, dirty: boolean, rowData: Record<string, unknown>): boolean {
    const key = this.key || this.componentDefinition?.key || 'email';
    const value = (data?.[key] as string) ?? (get(data, key) as string) ?? '';
    if (this.checkMailBlackList(value)) {
      this.setComponentValidity(
        [{
          message: this.t(this.errorMessage('blacklist_email')),
          level: 'error',
        }],
        dirty,
      );
      return false;
    }
    return super.checkComponentValidity(data, dirty, rowData);
  }

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      return isString(value);
    }
    return true;
  };

  renderReact = (ref: React.Ref<Element>) => {
    return (
      <EmailAdapter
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

export default CustomEmail;
