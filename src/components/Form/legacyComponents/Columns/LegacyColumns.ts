import { Components } from '#web-components/components/Formio';
import baseColumnsForm from 'formiojs/components/columns/Columns.form';
import { addUniqClasses, modifySelectRowData } from '#web-components/utils';
import { ComponentsConfig, FormioComponentName } from '../../types';
import { COMPONENT_CLASSES, defaultApiFields } from '../../constants';

const Columns = (Components as ComponentsConfig).components.columns;

export default class ColumnsLegacy extends Columns {
  static schema() {
    return Columns.schema({
      type: FormioComponentName.columnsLegacy,
      key: 'columnsLegacy',
    });
  }

  static get builderInfo() {
    return {
      ...Columns.builderInfo,
      schema: ColumnsLegacy.schema(),
    };
  }

  static editForm = () => baseColumnsForm([
    {
      key: 'api',
      components: defaultApiFields,
    },
  ]);

  constructor(component: Record<string, unknown>, options: Record<string, unknown>, data: unknown) {
    super(component, options, data);
    this.component.customClass = addUniqClasses(COMPONENT_CLASSES.bootstrapComponent, this.component.customClass);
  }

  checkCondition(row: Record<string, unknown>, data: Record<string, unknown>) {
    return super.checkCondition(modifySelectRowData(this.component, this.root, row), data);
  }
}
