import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Navbar, { NavbarProps } from '../Navbar';

export default {
  title: 'Components/Navbar',
  component: Navbar,
} as Meta;

const Template: StoryFn<NavbarProps> = (args) => (
  <Navbar {...args}>
    Logo
  </Navbar>
);

export const Default = Template.bind({});
export const WithoutBackground = Template.bind({});
WithoutBackground.args = {
  disableBackground: true,
};
