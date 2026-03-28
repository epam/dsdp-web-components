import { Components } from '#web-components/components/Formio';
import { Templates } from 'formiojs';
import type { FormI18n } from 'types/form';
import settingsForm from './CustomContentSettings';
import { COMPONENT_CLASSES } from '../../constants';
import { modifySelectRowData } from '../../utils';

type ContentContext = {
  instance: {
    id: string;
  },
  component: {
    hideContentLabel?: boolean;
    label: string;
    key: string;
    hideLabel: boolean;
  };
  options: {
    i18next: {
      t: FormI18n['t']
    }
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ContentComponent = (Components as any).components.content;

const contentTemplate = Templates.current.html.form;
const contentLabelTemplate = (instanceId: string, key: string, label: string) => {
  return `<label class="col-form-label" for="${instanceId}-${key}">${label}</label>`;
};

Templates.current = {
  html: {
    form: (ctx: ContentContext) => {
      const { component, instance } = ctx;
      const hideLabel = component.hideContentLabel === undefined ? component.hideLabel : component.hideContentLabel;

      return (hideLabel
        ? ''
        : contentLabelTemplate(
          instance.id,
          component.key,
          ctx.options.i18next.t(component.label),
        )) + contentTemplate(ctx);
    },
  },
};

export default class CustomContent extends ContentComponent {
  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.content, COMPONENT_CLASSES.bootstrapComponent);
    super.attach(element);
  }

  checkCondition(row: Record<string, unknown>, data: Record<string, unknown>) {
    return super.checkCondition(modifySelectRowData(this.component, this.root, row), data);
  }

  static editForm = settingsForm;
}
