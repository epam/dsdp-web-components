import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import ErrorInfoBox from '../ErrorInfoBox';

export default {
  title: 'Components/ErrorInfoBox',
  component: ErrorInfoBox,
} as Meta;

const Template: StoryFn = () => (
  <ErrorInfoBox>Box Content</ErrorInfoBox>
);

export const Default = Template.bind({});
