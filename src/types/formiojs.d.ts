import 'formiojs';

declare module 'formiojs/components/_classes/component/editForm/utils' {
  interface DefaultUtils {
    // @see: node_modules/formiojs/components/_classes/component/editForm/utils.js:66
    javaScriptValue(
      title: string,
      property: string,
      propertyJSON: string,
      weight: number,
      exampleHTML: string,
      exampleJSON: string,
      additionalParams?: string,
    ): Record<string, unknown>;
    logicVariablesTable(additional: string): string
  }

  const exports: DefaultUtils;

  export default exports;
}

declare module 'formiojs' {
  // Deeply augment the type of Components.components.field
  namespace Components {
    namespace components {
      class field {
        readonly shouldAddDefaultValue: boolean;
        convertNumberOrBoolToString(value: number | boolean): string;
      }
    }
  }
  namespace Utils {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function delay(fn: () => void, wait?: number, ...args?: any[]): () => void;
  }
}
