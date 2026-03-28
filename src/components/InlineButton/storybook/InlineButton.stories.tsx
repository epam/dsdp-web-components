import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import ArrowLeftIcon from '#web-components/assets/icons/arrowLeft.svg?react';

import InlineButton from '../InlineButton';

export default {
  title: 'Components/Controls/ButtonText',
  component: InlineButton,
} as Meta;

const Template: StoryFn = (args) => (
  <div>
    <div style={{ marginBottom: '20px' }}>
      <InlineButton {...args} component="button">
        Enabled
      </InlineButton>
    </div>
    <div style={{ marginBottom: '20px' }}>
      <InlineButton {...args} disabled>
        Disabled
      </InlineButton>
    </div>
    <div style={{ marginBottom: '20px' }}>
      <InlineButton {...args} leftIcon={<ArrowLeftIcon width={24} height={24} />}>
        Enabled with Icon
      </InlineButton>
    </div>
    <div style={{ marginBottom: '20px' }}>
      <InlineButton {...args} leftIcon={<ArrowLeftIcon width={24} height={24} />} disabled>
        Disabled with Icon
      </InlineButton>
    </div>
  </div>
);

export const Medium = Template.bind({});
Medium.args = {
  size: 'medium',
};
export const Small = Template.bind({});
Small.args = {
  size: 'small',
};
export const Large = Template.bind({});
Large.args = {
  size: 'large',
};
