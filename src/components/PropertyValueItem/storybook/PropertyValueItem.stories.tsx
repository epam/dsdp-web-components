import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import PropertyValueItem from '../PropertyValueItem';

export default {
  title: 'Components/PropertyValueItem',
  component: PropertyValueItem,
} as Meta;

const Template: StoryFn = () => (
  <PropertyValueItem property="Property Text" value="Value Text" />
);

export const Default = Template.bind({});
