import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import TopBar from '../TopBar';

export default {
  title: 'Components/Navigation/TopBar',
  component: TopBar,
} as Meta;

const Template: StoryFn = () => (
  <TopBar
    name="Name"
    fullName="Full name"
  />
);

export const Primary = Template.bind({});
