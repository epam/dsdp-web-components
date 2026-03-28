import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import { Props } from '../DateTimePicker';
import DateTimePicker from '../index';

export default {
  title: 'Components/DateTime Picker',
  component: DateTimePicker,
  args: {
    value: false,
    disabled: false,
    onChange: () => {},
    label: 'label',
    id: 'id',
    name: 'name',
    placeholder: 'placeholder',
    inputDisabled: false,
  },
} as Meta;

const Template: StoryFn<Props> = (args) => {
  const [value1, onValue1Change] = useState<string | null>(null);
  return (
    <div>
      <DateTimePicker {...args} value={value1} onChange={onValue1Change} />
    </div>
  );
};

export const Primary = Template.bind({});
