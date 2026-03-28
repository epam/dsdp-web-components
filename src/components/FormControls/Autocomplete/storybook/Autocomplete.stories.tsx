import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Autocomplete from '..';
import type { AutocompleteProps } from '../Autocomplete';

export default {
  title: 'Components/Inputs/Select',
  component: Autocomplete,
  args: {
    name: 'name',
    label: 'Label',
    placeholder: 'Placeholder',
    onChange: () => {},
    options: [
      {
        label: 'item1',
        value: 'one',
      },
      {
        label: 'item2',
        value: 'two',
      },
      {
        label: 'item3',
        value: 'three',
      },
      {
        label: 'item4',
        value: 'four',
      },
    ],
  },
} as Meta;

const Template: StoryFn<AutocompleteProps> = (args) => <Autocomplete {...args} />;

export const Normal = Template.bind({});

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};

export const WithError = Template.bind({});
WithError.args = {
  error: { message: 'error message' },
};

export const WithMultiple = Template.bind({});
WithMultiple.args = {
  multiple: true,
};

export const SmallSize = Template.bind({});
SmallSize.args = {
  size: 'small',
};
