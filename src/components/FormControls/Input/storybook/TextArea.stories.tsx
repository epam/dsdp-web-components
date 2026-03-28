import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Input, { InputProps } from '../Input';

export default {
  title: 'Components/Inputs/TextArea',
  component: Input,
  args: {
    label: 'Test label',
    name: 'name',
    placeholder: 'Placeholder',
    textArea: {
      rows: 3,
    },
  },
} as Meta;

const Template: StoryFn<InputProps> = (args) => (
  <Input {...args} />
);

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
  description: 'Some description',
};

export const SmallSize = Template.bind({});
SmallSize.args = {
  size: 'small',
};

export const WithAutoExpand = Template.bind({});
WithAutoExpand.args = {
  textArea: {
    rows: 3,
    autoExpand: true,
  },
};
