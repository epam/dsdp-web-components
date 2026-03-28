import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import MenuPanel, { Props } from '../MenuPanel';

const meta = {
  title: 'Components/Page Elements/MenuPanel',
  component: MenuPanel,
  args: {
    title: 'Title',
    linkComponent: (props: Record<string, unknown>) => (<span {...props} />),
    titleLink: '/home',
  },
} as Meta<typeof MenuPanel>;

export default meta;

const Template: StoryFn<Props> = (args) => (
  <MenuPanel {...args} />
);

export const Enabled = Template.bind({});

export const WithError = Template.bind({});
WithError.args = { hasError: true, unknownErrorText: 'Unknown error' };

export const WithCount = Template.bind({ count: 20, countDescription: 'Describe count' });
WithCount.args = { count: 20, countDescription: 'Describe count' };

export const Disabled = Template.bind({});
Disabled.args = { count: 20, countDescription: 'Describe count', disabled: true };
