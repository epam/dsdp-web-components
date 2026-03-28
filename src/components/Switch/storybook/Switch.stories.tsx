import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Switch, { SwitchProps } from '../Switch';

export default {
  title: 'Components/Switch',
  component: Switch,
  args: {
    value: false,
    name: 'name',
  },
} as Meta;

function Example(props: SwitchProps) {
  const { value: defaultValue } = props;
  const [value, setValue] = useState(defaultValue);
  return (
    <>
      <Switch value={value} onChange={setValue} />
      Status: {value.toString()}
    </>
  );
}

const Template: StoryFn<SwitchProps> = (args) => (
  <Switch {...args} />
);

const TemplateExample: StoryFn<SwitchProps> = (args) => (
  <Example {...args} />
);

export const Default = Template.bind({});
export const SwitchExample = TemplateExample.bind({});
