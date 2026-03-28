/* eslint-disable max-len */
import baseHiddenForm from 'formiojs/components/hidden/Hidden.form';
import formioUtils from 'formiojs/components/_classes/component/editForm/utils';
import { ignoreBuilderFields } from '#web-components/utils';
import { languageFunctionsDefinition } from '#web-components/components/Form/constants';

/**
 * This function returns the fields that should be present in the builder
 * You can extend the default one of any component
 * The values you pass are merged with the passed ones using the function unifyComponents (seacrh in formio.js source)
 *
 * *overrideEditForm* param is used when component key is equal to the default one to favor yours
 * *ignore* param will force the skipping of this component
 */
export default () => {
  return baseHiddenForm([
    {
      key: 'display',
      ignore: true,
    },
    {
      key: 'data',
      ignore: true,
    },
    {
      key: 'validation',
      ignore: true,
    },
    {
      key: 'conditional',
      ignore: true,
    },
    {
      key: 'api',
      components: [
        ...ignoreBuilderFields(['key', 'tags', 'properties']),
        {
          type: 'textarea',
          key: 'code',
          rows: 5,
          editor: 'ace',
          hideLabel: true,
          as: 'javascript',
          dataXpath: 'jsCodeEditor',
          input: true,
        },
        formioUtils.logicVariablesTable(`
          <tr><th>queryParams</th><td>Get query string of a URL.</td></tr>
          <tr><th>setValue</th><td>Function to set a value in the component. Example: setValue('editGrid', newValue).</td></tr>
          <tr><th>getComponent</th><td>Function to get the component. Example: getComponent('editGrid').</td></tr>
          ${languageFunctionsDefinition}
        `),
        {
          type: 'checkbox',
          key: 'isAllowCodeRunDuringInit',
          label: 'Allow code to run during component initialization.',
          input: true,
          defaultValue: true,
        },
      ],
    },
    {
      key: 'logic',
      ignore: true,
    },
    {
      key: 'layout',
      ignore: true,
    },
  ]);
};
