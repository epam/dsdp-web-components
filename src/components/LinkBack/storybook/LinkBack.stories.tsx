import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import LinkBack from '../LinkBack';

export default {
  title: 'Components/LinkBack',
  component: LinkBack,
} as Meta;

const Template: StoryFn = (args) => (
  // TODO: Declare this component outside parent component "Template" or memoize it.
  //  If you want to allow component creation in props, set allowAsProps option to true
  // eslint-disable-next-line react/no-unstable-nested-components
  <LinkBack to="/test" title="Back" component={(props) => <span {...props} />} {...args} />
);

export const Primary = Template.bind({});
