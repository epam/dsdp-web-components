import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import QrCode from '../QrCode';

export default {
  title: 'Components/QrCode',
  component: QrCode,
} as Meta;
const Template: StoryFn<typeof QrCode> = (args) => <QrCode {...args} />;

export const Default = Template.bind({});
Default.args = {
  data: 'https://example.com',
  size: 48,
};
