import get from 'lodash/get';
import formioUtils from 'formiojs/components/_classes/component/editForm/utils';
import { eachComponent, getContextComponents } from 'formiojs/utils/utils';
import { checkUniqueKeys } from '#web-components/utils/form';
import { EditGridComponent, FormComponent, FormioComponentName } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isNestedInGrid = (context: any) => {
  let show = true;
  context.utils.eachComponent(context.instance.options.editForm.components, (component: EditGridComponent) => {
    if ([FormioComponentName.editgridLatest].includes(component.type as FormioComponentName)
      && component.optimizedRendering) {
      context.utils.eachComponent(component.components, (nestedComponent: FormComponent) => {
        if (nestedComponent.id === context.data.id) {
          show = false;
        }
      });
    }
  });
  return show;
};

export const FORMIO_SELECT_VALUE_PROPERTY = 'value';

export const I18N_SEPARATOR = '.|.';

export const COMPONENT_CLASSES = {
  textfield: 'mdtuddm-textfield',
  number: 'mdtuddm-number',
  textarea: 'mdtuddm-textarea',
  radio: 'mdtuddm-radio',
  checkbox: 'mdtuddm-checkbox',
  file: 'mdtuddm-file',
  email: 'mdtuddm-email',
  map: 'mdtuddm-map',
  dataImport: 'mdtuddm-dataImport',
  editgrid: 'mdtuddm-editgrid',
  columns: 'mdtuddm-columns',
  datetime: 'mdtuddm-datetime',
  content: 'mdtuddm-content',
  select: 'mdtuddm-select',
  fieldset: 'mdtuddm-fieldset',
  table: 'mdtuddm-table',
  code: 'mdtuddm-code',
  buttonPrimaryComponent: 'mdtuddm-button-primary',
  buttonSecondaryComponent: 'mdtuddm-button-secondary',
  buttonCancelComponent: 'mdtuddm-button-cancel',
  bootstrapComponent: 'bootstrapFormStyles',
};

export const THOUSANDS_SEPARATOR = ' ';
export const DECIMAL_SEPARATOR = ',';

export const DEFAULT_INPUT_MASK_PLACEHOLDER_CHAR = '_';
export const MASK_REGEXP_CHARS = /a|\*|9/g;

export const NAVIGATION_CODE = '_action_code';
export const NAVIGATION_PATH = 'pathname';
export const SELECTION_FIELD = '_selection_field';
export const ACTION_SELECTION_FIELD = '_action_selection_field';
export const FLEX_FIELD = '_flex_field';
export const INITIAL_DATA_KEY = 'initialData';

export const tableSortSettings = [
  {
    key: 'sortAsNumber',
    label: 'Sort As Number',
    type: 'checkbox',
    input: true,
    defaultValue: false,
    tooltip: 'Should the value of this component be considered a number when sorting in grids (e.g. EditGrid).',
  },
];

export const tableSettingsTab = {
  label: 'Table',
  key: 'table',
  components: [
    {
      weight: 0,
      type: 'checkbox',
      label: 'Table View',
      tooltip: 'Shows this value within the table view of the submissions.',
      key: 'tableView',
      input: true,
    },
    {
      weight: 0,
      type: 'checkbox',
      label: 'Table column width',
      key: 'customColumnWidth',
      input: true,
    },
    {
      type: 'number',
      key: 'columnWidth',
      label: 'Column width',
      tooltip: 'Set the width in pixels for element in the table',
      input: true,
      weight: 0,
      defaultValue: 400,
      decimalLimit: 0,
      validate: {
        required: true,
        customMessage: 'Use numbers 0-9, amount of numbers min 1',
        min: 1,
      },
      customConditional: 'show = data.customColumnWidth',
    },
    ...tableSortSettings,
  ],
};

const parentVariableDefinition = '<tr>'
  + '<th>parent</th>'
  + '<td>The complete submission data object when this component is inside Latest EditGrid.</td>'
  + '</tr>';
const rowIndexVariableDefinition = '<tr>'
  + '<th>rowIndex</th>'
  + '<td>The number of item under edit inside EditGrid.</td>'
  + '</tr>';
export const languageFunctionsDefinition = `
  <tr><th>getUserLanguage</th><td>Function to get the current user language.</td></tr>
  <tr><th>getRegistryLanguage</th><td>Function to get the registry language.</td></tr>
  <tr><th>getRegistrySupportedLanguages</th><td>Function to get the supported languages.</td></tr>
`;
const additionalVariableDef = parentVariableDefinition + rowIndexVariableDefinition + languageFunctionsDefinition;

export const defaultValidationFields = [
  {
    overrideEditForm: true,
    type: 'panel',
    title: 'Custom Validation',
    collapsible: true,
    collapsed: true,
    style: { 'margin-bottom': '10px' },
    key: 'custom-validation-js',
    weight: 300,
    components: [
      formioUtils.logicVariablesTable(`<tr><th>input</th><td>The value that was input into this component</td></tr>
${additionalVariableDef}`),
      {
        type: 'textarea',
        key: 'validate.custom',
        rows: 5,
        editor: 'ace',
        hideLabel: true,
        as: 'javascript',
        input: true,
      },
      {
        type: 'htmlelement',
        tag: 'div',
        content: `
          <small>
            <p>Enter custom validation code.</p>
            <p>You must assign the <strong>valid</strong> variable as either <strong>true</strong>
             or an error message if validation fails.</p>
            <h5>Example:</h5>
            <pre>valid = (input === 'Joe') ? true : 'Your name must be "Joe"';</pre>
          </small>`,
      },
      {
        type: 'well',
        components: [
          {
            weight: 100,
            type: 'checkbox',
            label: 'Secret Validation',
            tooltip: 'Check this if you wish to perform the validation ONLY on the server side. '
              + 'This keeps your validation logic private and secret.',
            description: 'Check this if you wish to perform the validation ONLY on the server side. '
              + 'This keeps your validation logic private and secret.',
            key: 'validate.customPrivate',
            input: true,
          },
        ],
      },
    ],
  },
];

export const defaultDataFields = [
  {
    key: 'customDefaultValuePanel',
    components: [{
      key: 'customDefaultValue-json',
      ignore: true,
    }],
  },
  {
    overrideEditForm: true,
    ...formioUtils.javaScriptValue(
      'Custom Default Value',
      'customDefaultValue',
      'customDefaultValue',
      1000,
      '<p><h4>Example:</h4><pre>value = data.firstName + " " + data.lastName;</pre></p>',
      '<p><h4>Example:</h4><pre>{"cat": [{"var": "data.firstName"}, " ", {"var": "data.lastName"}]}</pre>',
      additionalVariableDef,
    ),
    customConditional: isNestedInGrid,
  },
  {
    overrideEditForm: true,
    ...formioUtils.javaScriptValue(
      'Calculated Value',
      'calculateValue',
      'calculateValue',
      1100,
      '<p><h4>Example:</h4><pre>value = data.a + data.b + data.c;</pre></p>',
      // eslint-disable-next-line max-len
      '<p><h4>Example:</h4><pre>{"+": [{"var": "data.a"}, {"var": "data.b"}, {"var": "data.c"}]}</pre><p><a target="_blank" href="http://formio.github.io/formio.js/app/examples/calculated.html">Click here for an example</a></p>',
      `<tr><th>token</th><td>The decoded JWT token for the authenticated user.</td></tr>${additionalVariableDef}`,
    ),
    customConditional: isNestedInGrid,
  },
];

export const defaultConditionalFields = [
  {
    overrideEditForm: true,
    ...formioUtils.javaScriptValue(
      'Advanced Conditions',
      'customConditional',
      'conditional.json',
      110,
      '<p>You must assign the <strong>show</strong> variable a boolean result.</p>'
      + '<p><strong>Note: Advanced Conditional logic will override the results of the Simple Conditional logic.'
      + '</strong></p>'
      + '<h5>Example</h5><pre>show = !!data.showMe;</pre>',
      '<p><a href="http://formio.github.io/formio.js/app/examples/conditions.html" target="_blank">'
      + 'Click here for an example</a></p>',
      additionalVariableDef,
    ),
    customConditional: isNestedInGrid,
  },
];

export const defaultApiFields = [
  {
    weight: 0,
    type: 'textfield',
    input: true,
    key: 'key',
    label: 'Property Name',
    tooltip: 'The name of this field in the API endpoint.',
    overrideEditForm: true,
    validate: {
      pattern: '(\\w|\\w[\\w-.]*\\w)',
      // eslint-disable-next-line max-len
      patternMessage: 'The property name must only contain alphanumeric characters, underscores, dots and dashes and should not be ended by dash or dot.',
      required: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      custom(context: any) {
        const key = get(context, 'data.key', {});
        const editComponent = get(context, 'instance.options.editComponent', {});
        const components = get(context, 'instance.options.editForm.components', {});
        const { id } = editComponent;
        let path;
        eachComponent(
          components,
          (comp: FormComponent, currentPath: string) => {
            if (comp.id === id) {
              path = currentPath;
            }
          },
        );
        const hasError = checkUniqueKeys(components, path, key);

        if (hasError) {
          return context.t('APIKeyNotUniqueError');
        }

        return true;
      },
    },
  },
];

/* eslint-disable quotes, max-len, @typescript-eslint/no-explicit-any */
export const defaultLogic = [{
  weight: 0,
  input: true,
  label: 'Advanced Logic',
  key: 'logic',
  overrideEditForm: true,
  templates: {
    header: '<div class="row"> \n  <div class="col-sm-6">\n    <strong>{{ value.length }} {{ ctx.t("Advanced Logic Configured") }}</strong>\n  </div>\n</div>',
    row: '<div class="row"> \n  <div class="col-sm-6">\n    <div>{{ row.name }} </div>\n  </div>\n  <div class="col-sm-2"> \n    <div class="btn-group pull-right"> \n      <div class="btn btn-default editRow">{{ ctx.t("Edit") }}</div> \n      <div class="btn btn-danger removeRow">{{ ctx.t("Delete") }}</div> \n    </div> \n  </div> \n</div>',
    footer: '',
  },
  type: 'editgrid',
  addAnother: 'Add Logic',
  saveRow: 'Save Logic',
  components: [{
    weight: 0,
    input: true,
    inputType: 'text',
    label: 'Logic Name',
    key: 'name',
    validate: {
      required: true,
    },
    type: 'textfield',
  }, {
    weight: 10,
    key: 'triggerPanel',
    input: false,
    title: 'Trigger',
    tableView: false,
    components: [{
      weight: 0,
      input: true,
      tableView: false,
      components: [{
        weight: 0,
        input: true,
        label: 'Type',
        key: 'type',
        tableView: false,
        data: {
          values: [{
            value: 'simple',
            label: 'Simple',
          }, {
            value: 'javascript',
            label: 'Javascript',
          }],
        },
        dataSrc: 'values',
        template: '<span>{{ item.label }}</span>',
        type: 'select',
      }, {
        weight: 10,
        label: '',
        key: 'simple',
        type: 'container',
        tableView: false,
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'simple';
        },
        components: [{
          input: true,
          key: 'show',
          label: 'Show',
          type: 'hidden',
          tableView: false,
          calculateValue: function calculateValue() {
            return true;
          },
        }, {
          type: 'select',
          input: true,
          label: 'When the form component:',
          key: 'when',
          dataSrc: 'custom',
          valueProperty: 'value',
          tableView: false,
          data: {
            custom: function custom(context: any) {
              return getContextComponents(context);
            },
          },
        }, {
          type: 'textfield',
          input: true,
          label: 'Has the value:',
          key: 'eq',
          tableView: false,
        }],
      }, {
        weight: 10,
        type: 'textarea',
        key: 'javascript',
        rows: 5,
        editor: 'ace',
        as: 'javascript',
        input: true,
        tableView: false,
        placeholder: "result = (data['mykey'] > 1);",
        description: '"row", "data", and "component" variables are available. Return "result".',
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'javascript';
        },
      }, {
        weight: 10,
        type: 'textarea',
        key: 'json',
        rows: 5,
        editor: 'ace',
        label: 'JSON Logic',
        as: 'json',
        input: true,
        tableView: false,
        placeholder: '{ ... }',
        description: '"row", "data", "component" and "_" variables are available. Return the result to be passed to the action if truthy.',
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'json';
        },
      }, {
        weight: 10,
        type: 'textfield',
        key: 'event',
        label: 'Event Name',
        placeholder: 'event',
        description: 'The event that will trigger this logic. You can trigger events externally or via a button.',
        tableView: false,
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'event';
        },
      }],
      key: 'trigger',
      type: 'container',
    }],
    type: 'panel',
  }, {
    weight: 20,
    input: true,
    label: 'Actions',
    key: 'actions',
    tableView: false,
    templates: {
      header: '<div class="row"> \n  <div class="col-sm-6"><strong>{{ value.length }} {{ ctx.t("actions") }}</strong></div>\n</div>',
      row: '<div class="row"> \n  <div class="col-sm-6">\n    <div>{{ row.name }} </div>\n  </div>\n  <div class="col-sm-2"> \n    <div class="btn-group pull-right"> \n      <div class="btn btn-default editRow">{{ ctx.t("Edit") }}</div> \n      <div class="btn btn-danger removeRow">{{ ctx.t("Delete") }}</div> \n    </div> \n  </div> \n</div>',
      footer: '',
    },
    type: 'editgrid',
    addAnother: 'Add Action',
    saveRow: 'Save Action',
    components: [{
      weight: 0,
      title: 'Action',
      input: false,
      key: 'actionPanel',
      type: 'panel',
      components: [{
        weight: 0,
        input: true,
        inputType: 'text',
        label: 'Action Name',
        key: 'name',
        validate: {
          required: true,
        },
        type: 'textfield',
      }, {
        weight: 10,
        input: true,
        label: 'Type',
        key: 'type',
        data: {
          values: [{
            value: 'property',
            label: 'Property',
          }],
        },
        dataSrc: 'values',
        template: '<span>{{ item.label }}</span>',
        type: 'select',
      }, {
        weight: 20,
        type: 'select',
        template: '<span>{{ item.label }}</span>',
        dataSrc: 'json',
        tableView: false,
        data: {
          json: [{
            label: 'Disabled',
            value: 'disabled',
            type: 'boolean',
          }],
        },
        key: 'property',
        label: 'Component Property',
        input: true,
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'property';
        },
      }, {
        weight: 30,
        input: true,
        label: 'Set State',
        key: 'state',
        tableView: false,
        data: {
          values: [{
            label: 'True',
            value: 'true',
          }, {
            label: 'False',
            value: 'false',
          }],
        },
        dataSrc: 'values',
        template: '<span>{{ item.label }}</span>',
        type: 'select',
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          // eslint-disable-next-line no-prototype-builtins
          return row.type === 'property' && row.hasOwnProperty('property') && row.property.type === 'boolean';
        },
      }, {
        weight: 30,
        type: 'textfield',
        key: 'text',
        label: 'Text',
        inputType: 'text',
        input: true,
        tableView: false,
        description: 'Can use templating with {{ data.myfield }}. "data", "row", "component" and "result" variables are available.',
        customConditional: function customConditional(ref: any) {
          const { row } = ref;
          // eslint-disable-next-line no-prototype-builtins
          return row.type === 'property' && row.hasOwnProperty('property') && row.property.type === 'string' && !row.property.component;
        },
      }, {
        weight: 20,
        input: true,
        label: 'Value (Javascript)',
        key: 'value',
        editor: 'ace',
        as: 'javascript',
        rows: 5,
        placeholder: 'value = data.myfield;',
        type: 'textarea',
        tableView: false,
        description: '"row", "data", "component", and "result" variables are available. Return the value.',
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'value';
        },
      }, {
        weight: 20,
        input: true,
        label: 'Schema Defenition',
        key: 'schemaDefinition',
        editor: 'ace',
        as: 'javascript',
        rows: 5,
        placeholder: "schema = { label: 'Updated' };",
        type: 'textarea',
        tableView: false,
        description: '"row", "data", "component", and "result" variables are available. Return the schema.',
        customConditional: function customConditional(ref: { row: any }) {
          const { row } = ref;
          return row.type === 'mergeComponentSchema';
        },
      }, Object.assign(formioUtils.logicVariablesTable('<tr><th>input</th><td>The value that was input into this component</td></tr>'), {
        customConditional: function customConditional(ref0: { row: any; }) {
          const { row } = ref0;
          return row.type === 'customAction';
        },
      }), {
        weight: 20,
        input: true,
        label: 'Custom Action (Javascript)',
        key: 'customAction',
        editor: 'ace',
        rows: 5,
        placeholder: 'value = data.myfield;',
        type: 'textarea',
        tableView: false,
        customConditional: function customConditional(ref1: { row: any; }) {
          const { row } = ref1;
          return row.type === 'customAction';
        },
      }],
    }],
  }],
}];

export const dataValuesValidation = {
  type: 'checkbox',
  key: 'isEnableDataValuesValidation',
  label: 'Data values validation',
  tooltip: 'When an unsupported value is used, you will see an error notification in the form preview mode',
  input: true,
};
/* eslint-enable quotes, max-len */
