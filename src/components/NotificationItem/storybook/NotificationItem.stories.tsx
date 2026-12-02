import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import InlineButton from '#web-components/components/InlineButton';
import NotificationItem, { Props } from '../NotificationItem';

export default {
  title: 'Components/Page Elements/Notification Card',
  component: NotificationItem,
  args: {
    notification: {
      id: 'id',
      isAcknowledged: false,
      subject: 'Title of the message goes here',
      message: 'Some description text of the message goes here. Some description text of the message goes here.',
      createdAt: '2022-07-29T11:08:16',
    },
    onOpen: () => null,
    localization: {
      newOne: 'New notification',
      hide: 'hide',
      show: 'show more',
    },
  },
} as Meta;

const Template: StoryFn<Props> = (args) => (
  <NotificationItem
    {...args}
  />
);

export const Default = Template.bind({});

export const WithActions = Template.bind({});
WithActions.args = {
  actions: (
    <>
      <InlineButton size="medium" onLinkClick={() => null}>Approve</InlineButton>
      <InlineButton size="medium" onLinkClick={() => null}>Reject</InlineButton>
    </>
  ),
};
