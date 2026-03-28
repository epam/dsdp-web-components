import React from 'react';
import { Meta, StoryFn } from '@storybook/react-vite';

import Stepper from '../Stepper';

export default {
  title: 'components/Stepper',
  component: Stepper,
} as Meta;

const Template: StoryFn<React.ComponentProps<typeof Stepper>> = (args) => (
  <Stepper {...args} />
);

export const Default = Template.bind({});
Default.args = {
  steps: [
    { label: 'Step 1', content: 'Content for Step 1' },
    { label: 'Step 2', content: 'Content for Step 2' },
    { label: 'Step 3', content: 'Content for Step 3' },
  ],
  activeStep: 1,
  orientation: 'vertical',
};
