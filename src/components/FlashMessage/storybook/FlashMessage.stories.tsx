import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import FlashMessage, { ViewType } from '../FlashMessage';

export default {
  title: 'Components/Page Elements/FlyOutNotifications',
  component: FlashMessage,
} as Meta;

const Template: StoryFn = (args) => (
  <FlashMessage
    status="none"
    title="Notification alert"
    message="We notify about the performance of services on these contacts"
    {...args}
  />
);
export const Info = Template.bind({});
Info.args = {
  status: 'info',
  viewType: ViewType.notification,
};
export const Success = Template.bind({});
Success.args = {
  status: 'success',
  viewType: ViewType.notification,
};
export const Warning = Template.bind({});
Warning.args = {
  status: 'warning',
  viewType: ViewType.notification,
};
export const Error = Template.bind({});
Error.args = {
  status: 'error',
  viewType: ViewType.notification,
};
export const Service = Template.bind({});
Service.args = {
  status: 'service',
  viewType: ViewType.plain,
};
export const Banner = Template.bind({});
Banner.args = {
  status: 'error',
  viewType: ViewType.plain,
  onClose: false,
};
export const WithButton = Template.bind({});
WithButton.args = {
  status: 'success',
  viewType: ViewType.notification,
  hasButton: true,
  buttonTitle: 'Button label',
};
