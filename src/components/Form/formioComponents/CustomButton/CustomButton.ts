import { Components } from '#web-components/components/Formio';
import { addUniqClasses } from '#web-components/utils';

import {
  ButtonAction, ButtonComponent, ComponentsConfig, FORMIO_EVENT,
} from '../../types';
import { COMPONENT_CLASSES, NAVIGATION_CODE, NAVIGATION_PATH } from '../../constants';
import settingsForm from './CustomButtonSettings';

const Button = (Components as ComponentsConfig).components.button;
export default class CustomButton extends Button {
  constructor(component: ButtonComponent, options: Record<string, unknown>, data: unknown) {
    super(component, options, data);

    const themeClass = `mdtuddm-button-${component.theme}`;
    const customClass = this.component.customClass.replace(/mdtuddm-button-[a-z]+/i, themeClass);

    this.component.customClass = addUniqClasses(
      COMPONENT_CLASSES.bootstrapComponent,
      this.component.disabled ? 'button-disabled' : '',
      themeClass,
      customClass,
    );
  }

  static editForm = settingsForm;

  handlerClick = (event: Event) => {
    if (this.component.action === ButtonAction.navigation || this.component.action === ButtonAction.portalNavigation) {
      event.preventDefault();
      event.stopPropagation();
      this.loading = true;
      if (this.component.actionCode) {
        this.data[NAVIGATION_CODE] = this.component.actionCode;
      }

      if (this.component.pathname) {
        this.data[NAVIGATION_PATH] = this.component.pathname;
      }

      return this.emit('customEvent', {
        type: FORMIO_EVENT.NAVIGATION,
        data: this.data,
      });
    }

    if (this.component.action === ButtonAction.save) {
      event.preventDefault();
      event.stopPropagation();

      return this.emit('customEvent', {
        type: FORMIO_EVENT.SAVE,
        data: this.data,
      });
    }
    return super.onClick(event);
  };

  onClick = (event: Event) => {
    if (this.component.confirmationEnable) {
      this.options.handleOpenConfirm(() => this.handlerClick(event), this.component.confirmationDescription);
      return null;
    }

    return this.handlerClick(event);
  };
}
