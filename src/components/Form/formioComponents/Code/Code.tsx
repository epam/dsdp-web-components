import { Components } from '#web-components/components/Formio';
import { COMPONENT_CLASSES } from '#web-components/components/Form/constants';
import { FormioComponentName } from '#web-components/components/Form/types';
import settingsForm from './CodeSettings';

const HiddenComponent = Components.components.hidden;

class Code extends HiddenComponent {
  static editForm = settingsForm;

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.code);
    super.attach(element);
  }

  public static schema() {
    return HiddenComponent.schema({
      type: FormioComponentName.code,
      label: 'Code',
      key: FormioComponentName.code,
      input: false,
      persistent: false,
    });
  }

  static get builderInfo() {
    return {
      title: 'Code',
      group: 'data',
      icon: 'code',
      weight: 0,
      preview: false,
      documentation: '/userguide/#code',
      schema: Code.schema(),
    };
  }

  get defaultSchema() {
    return Code.schema();
  }

  init() {
    super.init();
    if (this.component.isAllowCodeRunDuringInit && !this.builderMode) {
      this.runCode();
    }
  }

  runCode() {
    this.root?.formReady.then(() => {
      this.evaluate(this.component.code, {
        queryParams: window.location.search,
        setValue: (apiKey: string, value: unknown) => this.root?.getComponent(apiKey)?.setValue(
          value,
          { fromSubmission: false },
        ),
        getComponent: (apiKey: string) => this.root?.getComponent(apiKey),
      });
    });
  }
}

export default Code;
