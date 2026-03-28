import { Components } from '#web-components/components/Formio';
import { addUniqClasses, modifySelectRowData } from '#web-components/utils';
import { COMPONENT_CLASSES } from '#web-components/components/Form/constants';
import { Templates } from 'formiojs';
import { BREAKPOINTS } from '#web-components/types/theme';
import { getGridClassName, getGridOffsetClassName } from '#web-components/utils/common';
import settingsForm from './CustomColumnsSettings';

const FormioColumnsComponent = Components.components.columns;

type ColumnsContext = {
  component: {
    columns: {
      size: string | { value: string };
      currentWidth: number;
      offset: number;
    }[];
  };
  columnKey: string;
  columnComponents: string[]
};

Templates.current.columns = {
  form: (ctx: ColumnsContext) => {
    function getSizeOfColumn(size: string | { value: string }) {
      if (typeof size === 'string') {
        return size;
      }
      return size.value;
    }

    let template = '';
    ctx.component.columns.forEach((column, index) => {
      template += `
      <div
        class="MuiGrid-item ${getGridClassName(getSizeOfColumn(column.size), column.currentWidth)}
        ${getGridOffsetClassName(getSizeOfColumn(column.size), column.offset)}"
        ref="${ctx.columnKey}"
      >
        ${ctx.columnComponents[index]}
      </div>`;
    });
    return template;
  },
};

export default class CustomColumns extends FormioColumnsComponent {
  static editForm = settingsForm;

  private readonly deprecatedBreakpointsMap = {
    xs: BREAKPOINTS.XS,
    sm: BREAKPOINTS.MOBILE,
    md: BREAKPOINTS.TABLET_S,
    lg: BREAKPOINTS.DESKTOP_S,
    xl: BREAKPOINTS.DESKTOP_MAX,
  };

  constructor(component: Record<string, unknown>, options: Record<string, unknown>, data: unknown) {
    super(component, options, data);
    this.component.customClass = addUniqClasses(
      COMPONENT_CLASSES.columns,
      COMPONENT_CLASSES.bootstrapComponent,
      this.component.customClass,
      'MuiGrid-container MuiGrid-spacing-xs-4',
    );

    const comp = component as unknown as ReturnType<typeof CustomColumns.schema>;
    const deprecatedBreakpoints = Object.keys(this.deprecatedBreakpointsMap);
    this.component.columns = comp.columns.map((c: { size: string }) => {
      if (deprecatedBreakpoints.includes(c.size)) {
        return {
          ...c,
          size: this.deprecatedBreakpointsMap[c.size as keyof typeof this.deprecatedBreakpointsMap],
        };
      }
      return c;
    });
  }

  static schema() {
    return {
      ...FormioColumnsComponent.schema({}),
      columns: [
        {
          components: [], width: 6, offset: 0, size: BREAKPOINTS.TABLET_S,
        },
        {
          components: [], width: 6, offset: 0, size: BREAKPOINTS.TABLET_S,
        },
      ],
    };
  }

  static get builderInfo() {
    return {
      ...(FormioColumnsComponent as unknown as { builderInfo: Record<string, unknown> }).builderInfo,
      preview: false,
    };
  }

  checkCondition(row: Record<string, unknown>, data: Record<string, unknown>) {
    return super.checkCondition(modifySelectRowData(this.component, this.root, row), data);
  }
}
