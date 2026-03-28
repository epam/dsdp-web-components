import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import AccountType, { AccountTypeProps } from '../AccountType';

export default {
  title: 'Components/AccountType',
  component: AccountType,
  args: {
    isSelected: false,
    title: 'AccountType title',
    icon: <>👋</>,
  },
} as Meta;

const Template: StoryFn<AccountTypeProps> = (args) => <AccountType {...args} />;

export const Normal = Template.bind({});

export const Selected = Template.bind({});
Selected.args = {
  isSelected: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
