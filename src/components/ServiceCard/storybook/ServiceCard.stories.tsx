import React from 'react';
import { Meta, StoryFn } from '@storybook/react-vite';
import ServiceCard, { ServiceCardProps } from '../ServiceCard';

export default {
  title: 'components/Page elements/ServiceCard',
  component: ServiceCard,
  args: {
    children: 'Name',
  },
} as Meta;

const Template: StoryFn<ServiceCardProps> = (args) => (
  <ServiceCard {...args} />
);

export const Enabled = Template.bind({});

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
