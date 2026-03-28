import React from 'react';
import { ReactComponent, FormioUtils } from '#web-components/components/Formio';
import {
  cloneDeep,
  debounce, get, isArray, isEmpty, isObject, uniqBy,
} from 'lodash';
import qs from 'query-string';

import { FormioComponentName, SelectComponent } from '#web-components/components/Form/types';
import { ItemProps } from '#web-components/components/FormControls/Autocomplete/Autocomplete';
import {
  COMPONENT_CLASSES,
  FORMIO_SELECT_VALUE_PROPERTY,
  I18N_SEPARATOR,
} from '#web-components/components/Form/constants';
import { createRoot, Root } from 'react-dom/client';
import customAutocompleteSettings from './CustomAutocompleteSettings';
import AutocompleteAdapter from './AutocompleteAdapter';
import OptionsService from './OptionsService';
import CommonFormioComponent from '../CommonFormioComponent';

const DEFAULT_LIMIT = 100;

type MuiSelectItem = {
  label: string,
  value: string,
  originalValue?: Record<string, unknown> | string,
};

type RawSelectItem = MuiSelectItem | MuiSelectItem[] | Record<string, unknown> | string | string[] | null;

export default class CustomSelect extends CommonFormioComponent {
  static get builderInfo() {
    return {
      title: 'Select',
      icon: 'th-list',
      group: 'basic',
      documentation: '',
      weight: 70,
      schema: CustomSelect.schema(),
    };
  }

  static schema() {
    return ReactComponent.schema({
      type: FormioComponentName.select,
      label: 'Default Label',
      key: 'select',
      idPath: 'id',
      data: {
        values: [],
        json: '',
        url: '',
        resource: '',
        custom: '',
      },
      dataSrc: 'values',
      template: '{{ item.label }}',
      limit: DEFAULT_LIMIT,
      minSearch: 0,
    });
  }

  static readonly editForm = customAutocompleteSettings;

  private readonly SEARCH_DEBOUNCE_MS = 500;

  private reactRoot?: Root;

  public dirty = false;

  get componentDefinition() {
    return this.component as SelectComponent;
  }

  optionsService: OptionsService;

  constructor(component: SelectComponent, options: Record<string, unknown>, data: Record<string, unknown>) {
    super(component, options, data);

    this.optionsService = new OptionsService();
    this.optionsService.data$.subscribe(() => {
      this.reactInstance?.setState({ options: this.getFormattedOptions() });
      this.updateDataValue();
    });
  }

  attach(element: Element) {
    element?.classList.add(COMPONENT_CLASSES.select);
    return super.attach(element);
  }

  init = () => {
    if (!this.isLazyLoad) {
      this.loadOptions();
    }

    this.attachRefreshOnBlur();

    this.validators = this.validators.concat(['select', 'onlyAvailableItems']);
    return super.init();
  };

  attachRefreshOnBlur() {
    if (this.component.refreshOnBlur) {
      this.on('blur', (instance: { dataValue: unknown; }) => {
        this.checkRefreshOn([{ instance, value: instance.dataValue }], { fromBlur: true });
      });
    }
  }

  getFormattedOptions = () => {
    if (this.isDataSrcUrl) {
      const serverData = this.optionsService.data$.getValue().list;

      return serverData
        .filter((item) => {
          return !this.component.customFilter || this.evaluate(this.component.customFilter, {
            show: true,
            option: item,
            options: serverData,
          }, 'show');
        })
        .map((item) => this.getFormattedValue(item, false));
    }
    if (this.componentDefinition.dataSrc === 'custom') {
      const data = this.optionsService.data$.getValue().list;
      return data.map((item) => this.getFormattedValue(item, false));
    }
    const { values } = this.componentDefinition.data;
    if (get(values, '[0].value')) {
      return values.map((item) => this.getFormattedValue(item, false));
    }

    return [];
  };

  getOptions = () => {
    const options = this.getFormattedOptions();
    const currentValue = this.dataValue;

    if (isEmpty(currentValue)) {
      return options;
    }

    const currentFormattedValue = this.getFormattedValue(currentValue, false) as MuiSelectItem | MuiSelectItem[];

    return uniqBy([
      ...options,
      currentFormattedValue,
    ].flat(), 'value');
  };

  getOriginalOptions = () => {
    return this.getFormattedOptions().map((item) => get(item, 'originalValue') || item);
  };

  getCustomItems() {
    return this.evaluate(this.component.data.custom, {
      values: [],
    }, 'values') || [];
  }

  // Remove this nesting in FORMIO_SELECT_VALUE_PROPERTY after refactoring form definitions
  get selectOptions() {
    return this.getFormattedOptions().map((option) => ({ [FORMIO_SELECT_VALUE_PROPERTY]: option }));
  }

  private extractPlainText(html: string): string {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return (doc.body.textContent || '').trim();
  }

  itemTemplate(item: unknown) {
    const data = item as Record<string, unknown> | string;
    if (isEmpty(data)) {
      return '';
    }
    // If they wish to show the value in read only mode, then just return the itemValue here.
    if (this.options.readOnly && this.component.readOnlyValue) {
      return this.itemValue(data);
    }
    if (typeof data === 'string') {
      return this.t(data);
    }
    // Perform a fast interpretation if we should not use the template.
    if (!this.component.template) {
      const itemLabel = data.label || data;
      return (typeof itemLabel === 'string') ? this.t(itemLabel) : itemLabel;
    }

    if (data.data) {
      // checking additional fields in the template for the selected Entire Object option
      const hasNestedFields = /item\.data\.\w*/g.test(this.component.template);
      data.data = this.isEntireObjectDisplay() && isObject(data.data) && !hasNestedFields
        ? JSON.stringify(data.data)
        : data.data;
    }
    const template = this.sanitize(
      this.component.template
        ? this.interpolate(this.component.template, { item: data }) : data.label,
    );
    if (template) {
      // get text from HTML template
      const label = this.extractPlainText(template);

      if (!label || !this.t(label)) {
        return '';
      }
      const tLabel = this.t(label);
      // This 2 lines disable support html in templates, with material select it is hard to implement this.
      // const translatedLabel = template.replace(label, tLabel);
      // return translatedLabel;
      return tLabel;
    }

    return JSON.stringify(data);
  }

  handleInputChange = (value: string | number) => {
    this.loadOptions(value.toString());
  };

  handleInputFocus = () => {
    const { isLoaded } = this.optionsService.data$.getValue();
    if (this.isLazyLoad && !isLoaded) {
      this.loadOptions();
    }
  };

  // FUNCTION IS DIFFERENT FROM FORM.IO SOURCE
  getValueAsString(data: Record<string, unknown> | Array<Record<string, unknown>>) {
    return (this.component.multiple && Array.isArray(data))
      ? data.map((item) => this.itemTemplate(item)).join(', ')
      : this.itemTemplate(data);
  }

  getSearchField() {
    const { searchField = '' } = this.componentDefinition;
    if (!searchField.includes('{{')) {
      return searchField;
    }

    return this.interpolate(searchField, {});
  }

  loadOptions = debounce((search?: string) => {
    if (this.isDataSrcUrl) {
      const {
        filter, disableLimit, limit, data, minSearch,
      } = this.componentDefinition;
      const searchField = this.getSearchField();
      let query = {} as Record<string, string | number>;

      if (minSearch && (!search || (search.length < minSearch))) {
        this.optionsService.setData([]);
        return;
      }

      if (filter) {
        let filterObj = {};
        const interpolatedFilter = this.interpolate(filter, {});
        filterObj = qs.parse(interpolatedFilter);
        query = filterObj;
      }

      if (!disableLimit) {
        query.limit = limit || DEFAULT_LIMIT;
      }

      if (search && searchField) {
        query[searchField] = search;
      }

      this.optionsService.loadData({
        url: data.url,
        headers: data.headers,
        query,
        withCredentials: this.componentDefinition.withCredentials !== false,
        dataPath: this.componentDefinition.selectValues,
      }).subscribe();
    } else if (this.componentDefinition.dataSrc === 'custom') {
      const items = this.getCustomItems();
      this.optionsService.setData(items);
    }
  }, this.SEARCH_DEBOUNCE_MS, { leading: true });

  refresh = () => {
    if (this.disabled) {
      return;
    }
    if (this.component.clearOnRefresh) {
      this.setValue(this.emptyValue);
      this.updateValue(this.emptyValue);
    }

    this.updateItems(null, true);
    this.loadOptions();
    super.refresh();
  };

  handleChange = (d: Array<ItemProps> | ItemProps | null) => {
    const data = cloneDeep(d);
    this.dirty = true;
    this.setPristine(false);
    if (!data) {
      return this.updateValue(null);
    }
    if (isArray(data) && this.componentDefinition.multiple) {
      return this.updateValue(data.map((item) => item.originalValue || item));
    }
    if (isArray(data) && !this.componentDefinition.multiple) {
      return this.updateValue(data);
    }
    if (!isArray(data)) {
      return this.updateValue(data.originalValue);
    }
    return data;
  };

  private getFormattedStringItem(item: string): Required<MuiSelectItem> {
    const value = item;
    const label = this.itemTemplate(item);
    return {
      value,
      label,
      originalValue: item,
    };
  }

  /**
   * @returns @type {MuiSelectItem} value formatted for mui autocomplete but with originalValue field
  */
  getFormattedValue = (
    item: RawSelectItem,
    useEmptyValue = true,
  ): MuiSelectItem | MuiSelectItem[] | typeof this.emptyValue => {
    if (this.componentDefinition.multiple && !isArray(item) && useEmptyValue) {
      return this.emptyValue;
    }
    if (!item || (isArray(item) && item.length === 0)) {
      return this.emptyValue;
    }
    if (isArray(item)) {
      return item.map((element) => {
        if (typeof element === 'string') {
          return this.getFormattedStringItem(element);
        }
        if ('originalValue' in element) {
          return element;
        }
        const value = get(element, this.componentDefinition.valueProperty || 'value') || '';
        const label = this.itemTemplate(this.convertNumberOrBoolToString(element));
        return {
          value,
          label,
          originalValue: element,
        };
      });
    }
    if (typeof item === 'string') {
      return this.getFormattedStringItem(item);
    }
    if (item.originalValue) {
      return item;
    }
    const value = get(item, this.componentDefinition.valueProperty || 'value') || '';
    const label = this.itemTemplate(this.convertNumberOrBoolToString(item));
    return {
      value,
      label,
      originalValue: item,
    };
  };

  // realization in formio Component looks wrong
  get shouldAddDefaultValue() {
    if (this.dirty) {
      return false;
    }
    return (this.componentDefinition.defaultValue && !isEmpty(this.componentDefinition.defaultValue))
    || this.componentDefinition.customDefaultValue;
  }

  updateDataValue = () => {
    if (this.component.calculateValue) {
      this.triggerChange();
    }
    if (this.shouldAddDefaultValue && !this.component.hidden) {
      // If a default value is provided then select it.
      const { defaultValue } = this;
      const value = defaultValue?.originalValue || defaultValue;
      this.updateValue(value);
    }
  };

  get emptyValue() {
    if (this.component.multiple) {
      return [];
    }
    return {};
  }

  get isDataSrcUrl() {
    return this.componentDefinition.dataSrc === 'url';
  }

  get isLazyLoad() {
    return this.componentDefinition.lazyLoad && this.isDataSrcUrl;
  }

  get isSearchingOnServer() {
    return this.componentDefinition.searchField && this.isDataSrcUrl;
  }

  checkFormat = (value: unknown): boolean => {
    if (this.component.isEnableDataValuesValidation) {
      if (this.component.multiple && isArray(value)) {
        return true;
      }
      return isObject(value);
    }
    return true;
  };

  // The check was added due to the problem that the defaultValue
  // does not match the multiple data type being used.
  get checkValueFormatMismatch() {
    const isMultiple = this.componentDefinition.multiple;
    const dataValueString = JSON.stringify(this.dataValue);

    return (isMultiple && dataValueString === '{}') || (!isMultiple && dataValueString === '[]');
  }

  async attachReact(element: Element, ref: (element: Element) => void) {
    // Avoid recreating a root if React 18 StrictMode triggers effects twice
    return new Promise<void>((resolve) => {
      this.reactRoot ??= createRoot(element);

      const onInputChange = (text: string | number) => {
        if (this.isSearchingOnServer) {
          this.handleInputChange(text);
        }
      };
      const onMount = () => {
        resolve();
      };

      this.reactRoot.render(
        this.renderReact(ref, this.handleChange, onInputChange, onMount),
      );
    });
  }

  detachReact(_element: Element): void {
    if (this.reactRoot) {
      this.reactRoot.unmount();
      this.reactRoot = undefined;
    }
  }

  protected handleOnBlure = () => {
    this.root.pendingBlur = FormioUtils.delay(() => {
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

  renderReact = (
    ref: React.Ref<Element>,
    onChange: (value: ItemProps | ItemProps[] | null) => void,
    onInputChange: (value: string | number) => void,
    onMount?: () => void,
  ) => {
    if (this.checkValueFormatMismatch) {
      this.updateValue(this.emptyValue);
    }
    return (
      <AutocompleteAdapter
        ref={ref}
        emptyValue={this.emptyValue}
        checkFormat={this.checkFormat}
        invalidComponentValueMessage={this.getInvalidComponentValueMessage}
        theme={this.root.options.theme}
        component={this.componentDefinition}
        value={this.dataValue}
        onChange={onChange}
        options={this.getOptions()}
        onInputChange={onInputChange}
        onInputFocus={this.handleInputFocus}
        onInputBlur={this.handleOnBlure}
        valueFormatter={this.getFormattedValue}
        noOptionsText={
          this.t(`customFormioComponents${I18N_SEPARATOR}select${I18N_SEPARATOR}noOptionsText`)
        }
        error={this.error}
        disabled={this.disabled}
        name={get(this, 'info.attr.name')}
        i18n={this.options.i18next}
        onMount={onMount}
        isSearchingOnServer={this.isSearchingOnServer}
      />
    );
  };
}
