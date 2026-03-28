import { Components } from '#web-components/components/Formio';

import { addUniqClasses } from '#web-components/utils';
import {
  withLegacyComponent,
} from '#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent';
import baseTextFieldForm from 'formiojs/components/textfield/TextField.form';

import { ComponentsConfig, FormioComponentName } from '../../types';
import {
  COMPONENT_CLASSES,
  defaultApiFields,
} from '../../constants';

const TextField = (Components as ComponentsConfig).components.textfield;

export default class TextFieldLegacy extends withLegacyComponent(TextField) {
  static schema() {
    return TextField.schema({
      type: FormioComponentName.textfieldLegacy,
      key: 'textfieldLegacy',
    });
  }

  static get builderInfo() {
    return {
      ...TextField.builderInfo,
      schema: TextFieldLegacy.schema(),
    };
  }

  static editForm = () => baseTextFieldForm([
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
