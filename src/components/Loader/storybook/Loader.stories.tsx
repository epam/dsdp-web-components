import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Loader from '../Loader';

export default {
  title: 'Components/Loader',
  component: Loader,
  args: {
    show: true,
  },
} as Meta;

const Template: StoryFn = (args) => (
  <Loader {...args} loaderIcon={<svg />} />
);

export const Primary = Template.bind({ });
export const WithDescription = Template.bind({ });
WithDescription.args = {
  description: 'Please wait. Saving data takes some time',
};
