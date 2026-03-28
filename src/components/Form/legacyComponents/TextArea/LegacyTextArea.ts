import { Components } from '#web-components/components/Formio';
import baseTextAreaForm from 'formiojs/components/textarea/TextArea.form';

import {
  withLegacyComponent,
} from '#web-components/components/Form/components/WithLegacyComponent/WithLegacyComponent';
import { addUniqClasses } from '#web-components/utils';

import { ComponentsConfig, FormioComponentName } from '../../types';
import { COMPONENT_CLASSES, defaultApiFields } from '../../constants';

const TextArea = (Components as ComponentsConfig).components.textarea;

export default class TextAreaLegacy extends withLegacyComponent(TextArea) {
  static schema() {
    return TextArea.schema({
      type: FormioComponentName.textareaLegacy,
      key: 'textareaLegacy',
    });
  }

  static get builderInfo() {
    return {
      ...TextArea.builderInfo,
      schema: TextAreaLegacy.schema(),
    };
  }

  static editForm = () => baseTextAreaForm([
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
