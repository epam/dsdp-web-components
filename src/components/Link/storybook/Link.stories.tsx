import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Link from '../Link';

export default {
  title: 'Components/Link',
  component: Link,
} as Meta;

const Template: StoryFn = (args) => (
  // TODO: Declare this component outside parent component "Template" or memoize it.
  //  If you want to allow component creation in props, set allowAsProps option to true
  // eslint-disable-next-line react/no-unstable-nested-components
  <Link to="/test" component={(props) => (<span {...props} />)} {...args}>
    Link
  </Link>
);

export const Primary = Template.bind({});
