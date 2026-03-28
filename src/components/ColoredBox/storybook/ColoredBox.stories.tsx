import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import ColoredBox from '../ColoredBox';

export default {
  title: 'Components/ColoredBox',
  component: ColoredBox,
} as Meta;

const Template: StoryFn = () => (
  <ColoredBox>Box Content</ColoredBox>
);

export const Default = Template.bind({});
