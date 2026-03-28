import { Components } from '#web-components/components/Formio';
import baseCheckboxForm from 'formiojs/components/checkbox/Checkbox.form';

import { addUniqClasses } from '#web-components/utils';
import {
  withLegacyComponent,
} from '#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent';
import { ComponentsConfig, FormioComponentName } from '../../types';
import { COMPONENT_CLASSES, defaultApiFields } from '../../constants';

const Checkbox = (Components as ComponentsConfig).components.checkbox;

export default class CheckboxLegacy extends withLegacyComponent(Checkbox) {
  static schema() {
    return Checkbox.schema({
      type: [FormioComponentName.checkboxLegacy],
      key: 'checkboxLegacy',
    });
  }

  static get builderInfo() {
    return {
      ...Checkbox.builderInfo,
      schema: CheckboxLegacy.schema(),
    };
  }

  static editForm = () => baseCheckboxForm([
    {
      key: 'api',
      components: defaultApiFields,
    },
  ]);

  constructor(component: Record<string, unknown>, options: Record<string, unknown>, data: unknown) {
    super(component, options, data);
    this.component.customClass = addUniqClasses(COMPONENT_CLASSES.bootstrapComponent, this.component.customClass);
  }
}
