import React from 'react';
import {
  describe, it, expect,
} from 'vitest';
import { render } from '#shared/utils/testUtils';
import * as Icons from '../index';

describe('Icons dynamic common test', () => {
  const iconNames = Object.keys(Icons);
  iconNames.forEach((componentName) => {
    const Component = (Icons as any)[componentName as any];

    it(`should render ${componentName} and pass className`, () => {
      const { container } = render(<Component className={`icon-${componentName}`} />);
      expect(container.getElementsByClassName(`icon-${componentName}`).length).toBeTruthy();
    });
  });
});
