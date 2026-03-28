import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Chip from '..';
import type { ChipProps } from '../Chip';

export default {
  title: 'Components/Controls/Chip',
  component: Chip,
  args: {
    label: 'Chip name',
  },
} as Meta;

const Template: StoryFn<ChipProps> = (args) => <Chip {...args} />;

export const Enabled = Template.bind({});

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
