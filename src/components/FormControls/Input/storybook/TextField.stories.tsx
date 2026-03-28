import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import InfoOutlinedIcon from '@material-ui/icons/InfoOutlined';
import Input, { InputProps } from '../Input';

export default {
  title: 'Components/Inputs/TextField',
  component: Input,
  args: {
    label: 'Test label',
    name: 'name',
    placeholder: 'Placeholder',
    autoComplete: 'on',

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

export const WithPrefix = Template.bind({});
WithPrefix.args = {
  prefix: <InfoOutlinedIcon />,
};

export const WithSuffix = Template.bind({});
WithSuffix.args = {
  suffix: <InfoOutlinedIcon />,
};

export const SmallSize = Template.bind({});
SmallSize.args = {
  size: 'small',
};

export const WithInputMask = Template.bind({});
WithInputMask.args = {
  inputMask: '(999) 999-99-99',
  inputMaskPlaceholderChar: '_',
};

export const WithNumberFormat = Template.bind({});
WithNumberFormat.args = {
  requireDecimal: true,
  decimalLimit: 2,
  withNumberFormat: true,
  delimiter: true,
};
