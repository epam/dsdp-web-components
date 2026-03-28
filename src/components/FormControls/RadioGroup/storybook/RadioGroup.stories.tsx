import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import RadioGroup from '..';
import { RadioGroupProps } from '../RadioGroup';

export default {
  title: 'Components/Controls/RadioGroup',
  component: RadioGroup,
  args: {
    items: [
      {
        label: 'test1',
        value: 'test1',
      },
      {
        label: 'test2',
        value: 'test2',
      },
    ],
  },
} as Meta;

const Template: StoryFn<RadioGroupProps> = (args) => {
  const [value, setValue] = useState('');
  return <RadioGroup {...args} value={value} onChange={setValue} />;
};

export const Enabled = Template.bind({});

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};

export const WithError = Template.bind({});
WithError.args = {
  error: {
    message: 'Error message',
  },
};

export const WithDescription = Template.bind({});
WithDescription.args = {
  description: 'Description',
};
