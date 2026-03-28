import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import AccountMenu, { AccountMenuProps } from '../AccountMenu';

export default {
  title: 'Components/Navigation/AccountMenu',
  component: AccountMenu,
  args: {
    name: 'John Doe',
    shortName: 'JD',
    profileLabel: 'Profile',
    logoutLabel: 'Logout',
    profilePath: '/profile',
    linkComponent: 'a',
  },
} as Meta;

const Template: StoryFn<AccountMenuProps> = (args) => (
  <AccountMenu
    {...args}
  >
    <MenuItem>Full account name</MenuItem>
    <MenuItem>Logout</MenuItem>
  </AccountMenu>
);

export const Enabled = Template.bind({});
export const Selected = Template.bind({});
Selected.args = {
  selected: true,
};
export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
