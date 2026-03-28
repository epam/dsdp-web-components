import { eachComponent } from 'formiojs/utils/utils';

import { FormComponent } from '#web-components/components/Form/types';

export function checkUniqueKeys(
  components: Array<FormComponent>,
  componentPath?: string,
  componentKey?: string,
): boolean {
  const keys = new Set();
  let hasError = false;

  eachComponent<FormComponent>(
    components,
    (comp: FormComponent, path: string) => {
      let calculatedPath = path;
      if (componentPath && path === componentPath) {
        const lastDotIndex = path.lastIndexOf('.');
        calculatedPath = path.substring(0, lastDotIndex + 1) + componentKey;
      }

      if (keys.has(calculatedPath)) {
        hasError = true;
      } else {
        keys.add(calculatedPath);
      }

      if ('components' in comp && comp.components) {
        checkUniqueKeys(comp.components, componentPath, componentKey);
      }
    },
  );

  return hasError;
}
