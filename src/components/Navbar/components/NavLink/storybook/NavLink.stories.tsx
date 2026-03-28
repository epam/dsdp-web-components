import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import NavLink, { NavLinkProps } from '../NavLink';

export default {
  title: 'Components/Navigation/NavLink',
  component: NavLink,
  args: {
    name: 'Tab name',
    component: (props: Record<string, unknown>) => (<span {...props} />),
    to: '/',
    icon: <span className="material-icons-outlined">grid_view</span>,
  },
} as Meta;

const Template: StoryFn<NavLinkProps> = (args) => (
  <NavLink {...args} />
);

export const Enabled = Template.bind({});
export const Selected = Template.bind({});
export const Disabled = Template.bind({});
Selected.args = {
  selected: true,
};
Disabled.args = {
  disabled: true,
};
