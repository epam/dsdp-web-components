import { ReactElement } from 'react';
import { flushSync } from 'react-dom';
import ReactComponent from '#web-components/components/Formio/ReactComponent';
import { delay } from 'formiojs/utils/utils';
import { INITIAL_DATA_KEY, NAVIGATION_CODE } from '#web-components/components/Form/constants';
import { modifySelectRowData, checkRefresh } from '#web-components/utils';
import { renderLabelTemplate } from '#web-components/components/Form/utils';
import { createRoot, Root } from 'react-dom/client';

abstract class CommonFormioComponent extends ReactComponent {
  /**
   * This function tells the form builder about your component. It's name, icon and what group it should be in.
   *
   * @returns {{title: string, icon: string, group: string, documentation: string, weight: number, schema: *}}
   */
  static get builderInfo() {
    /* OVERWRITE THIS */
    return {
      title: '',
      icon: '',
      group: '',
      documentation: '',
      weight: 0,
      schema: {},
    };
  }

  /**
   * This function is the default settings (in builder) for the component.
   * At a minimum you want to set the type to the registered
   *
   * @param sources
   * @returns {*}
   */
  static schema() {
    /* OVERWRITE THIS */
    return ReactComponent.schema({
      type: '',
      label: 'Default Label',
      key: '',
    });
  }

  /*
  * Defines the settingsForm when editing a component in the builder.
  * OVERWRITE THIS
  */
  static editForm = {};

  reactRoot?: Root;

  labelComponent = 'label';

  abstract renderReact: (ref: (element: Element) => void) => ReactElement;

  public constructor(component: unknown, options: Record<string, unknown>, data: Record<string, unknown>) {
    super(component, options, data);
  }

  abstract get emptyValue(): unknown;

  abstract checkFormat(value: unknown): boolean;

  protected get getInvalidComponentValueMessage(): string {
    return this.options.invalidComponentValueMessage || this.t('invalidComponentValue');
  }

  checkValidity(data: Record<string, unknown>, dirty: boolean, rowData: Record<string, unknown>, silentCheck: boolean) {
    const valid = Object.getPrototypeOf(ReactComponent.prototype).checkValidity
      .call(this, data, dirty, rowData, silentCheck);
    if (!valid) {
      return false;
    }
    return this.validate(data, dirty, rowData);
  }

  setCustomValidity(messages: Array<unknown>, dirty: boolean, external: unknown) {
    const previousMessage = this.error?.message;
    const result = super.setCustomValidity(messages, dirty, external);

    if (previousMessage !== this.error?.message) {
      this.reactInstance?.setState({ error: this.error });
    }
    return result;
  }

  updateValue = (value: unknown, flags = {}) => {
    return super.updateValue(value, { ...flags, modified: true });
  };

  setValue(value: unknown, flags: { fromSubmission?: boolean, noUpdateEvent?: boolean } = {}) {
    const result = super.setValue(value, flags);
    if (!flags.fromSubmission) {
      super.updateValue(value, flags);
    }
    return result;
  }

  rerender() {
    if (this.refs[`react-${this.id}`]) {
      this.reactInstance?.forceUpdate();
    }
  }

  refresh(..._args: unknown[]) {
    this.rerender();
  }

  init() {
    return super.init();
  }

  /**
   * This function is called when the DIV has been rendered and added to the DOM.
   * You can now instantiate the react component.
   *
   * @param element
   * #returns ReactInstance
   */
  /**
   * This function is called when the DIV has been rendered and added to the DOM.
   * You can now instantiate the react component.
   *
   * @param element
   * #returns ReactInstance
   */
  async attachReact(element: Element | DocumentFragment, ref: (element: Element) => void) {
    const root: Root = createRoot(element);
    this.reactRoot = root;
    flushSync(() => {
      root.render(this.renderReact(ref));
    });
  }

  /**
   * Automatically detach any react components.
   *
   * @param element
   */
  // eslint-disable-next-line class-methods-use-this
  detachReact(element: Element | DocumentFragment) {
    if (element && this.reactRoot) {
      this.reactRoot?.unmount();
      this.reactInstance = null;
    }
  }

  build(element: Element) {
    super.build(element);
    super.rebuild();
  }

  protected handleOnBlure = () => {
    this.root.pendingBlur = delay(() => {
      this.emit('blur', this);
      if (this.component.validateOn === 'blur') {
        this.root.triggerChange({ fromBlur: true }, {
          instance: this,
          component: this.component,
          value: this.dataValue,
          flags: { fromBlur: true },
        });
      }
      this.root.focusedComponent = null;
      this.root.pendingBlur = null;
    });
  };

  checkCondition(row: Record<string, unknown>, data: Record<string, unknown>) {
    return super.checkCondition(modifySelectRowData(this.component, this.root, row), data);
  }

  shouldSkipValidation(data: Record<string, unknown>, dirty: boolean, row: Record<string, unknown>) {
    if (data[NAVIGATION_CODE]) {
      return true;
    }
    return super.shouldSkipValidation(data, dirty, row);
  }

  checkRefresh(refreshData: string, changed: Record<string, unknown>, flags: Record<string, unknown>) {
    return checkRefresh.call(this, refreshData, changed, flags);
  }

  evalContext(additional: Record<string, unknown> = {}) {
    return super.evalContext({
      ...additional,
      data: {
        ...(this.options[INITIAL_DATA_KEY] || {}),
        ...this.rootValue,
      },
    });
  }

  renderTemplate(name: string, data: unknown, modeOption: unknown[]) {
    if (this.labelComponent === 'span' && name === 'label') {
      return renderLabelTemplate.call(this);
    }

    return super.renderTemplate(name, data, modeOption);
  }
}

export default CommonFormioComponent;
