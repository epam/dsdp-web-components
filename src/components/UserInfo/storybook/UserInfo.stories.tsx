import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import UserInfo from '../UserInfo';

export default {
  title: 'Components/UserInfo',
  component: UserInfo,
} as Meta;

const Template: StoryFn<typeof UserInfo> = (args) => <UserInfo {...args} />;

export const Default = Template.bind({}); Default.args = {
  currentUser: {
    name: 'John Doe',
  },
  data: [
    {
      label: 'Personal ID',
      value: 'ID12345',
      dataXpath: { text: 'user.pin.value' },
    },
    {
      label: 'Organization ID',
      value: '1002345671',
      dataXpath: { text: 'user.voen.value' },
    },
    {
      label: 'Organization name',
      value: 'Example Technology LLC',
      dataXpath: { text: 'user.organizationName.value' },
    },
    {
      label: 'Position',
      value: 'Director',
      dataXpath: { text: 'user.position.value' },
    },
  ],
};

export const WithManyItems = Template.bind({});
WithManyItems.args = {
  currentUser: {
    name: 'Jane Smith',
  },
  data: [
    {
      label: 'Personal ID',
      value: 'ID12345',
      dataXpath: { text: 'user.pin.value' },
    },
    {
      label: 'Organization ID',
      value: '1002345671',
      dataXpath: { text: 'user.voen.value' },
    },
    {
      label: 'Organization name',
      value: 'Example Technology LLC',
      dataXpath: { text: 'user.organizationName.value' },
    },
    {
      label: 'Position',
      value: 'Director',
      dataXpath: { text: 'user.position.value' },
    },
  ],
};

export const SingleName = Template.bind({});
SingleName.args = {
  currentUser: {
    name: 'Organization Name',
  },
  data: [
    {
      label: 'Organization ID',
      value: '1234567890',
      dataXpath: { text: 'user.voen.value' },
    },
  ],
};
