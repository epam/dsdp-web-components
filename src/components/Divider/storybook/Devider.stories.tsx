import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Divider from '../Divider';

export default {
  title: 'Components/Divider',
  component: Divider,
} as Meta;

const Template: StoryFn = (args) => <Divider {...args} />;

export const Primary = Template.bind({});
