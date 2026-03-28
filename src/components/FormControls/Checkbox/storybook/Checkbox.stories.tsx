import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import { Props } from '../Checkbox';
import Checkbox from '../index';

// TODO: connect FormioModule to be able to test custom components
// Formio.use(FormioModule);

export default {
  title: 'Components/Controls/Checkbox',
  component: Checkbox,
  args: {
    value: false,
    onChange: () => {},
    label: 'label',
    id: 'id',
  },
} as Meta;

const Template: StoryFn<Props> = (args) => {
  const [value1, onValue1Change] = useState(false);
  const [value2, onValue2Change] = useState(false);
  return (
    <div>
      <Checkbox {...args} value={value1} onChange={onValue1Change} />
      <Checkbox {...args} value={value2} onChange={onValue2Change} disabled />
    </div>
  );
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

export const Required = Template.bind({});
Required.args = {
  required: true,
};
