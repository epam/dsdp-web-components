import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import LogoLink, { LogoLinkProps } from '../LogoLink';

export default {
  title: 'Components/Navigation/LogoLink',
  component: LogoLink,
  args: {
    appTitle: 'appTitle',
    homePath: '/',
    logoIcon: <svg />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navLinkComponent: (props: any) => (<span {...props} />),
  },
} as Meta;

const Template: StoryFn<LogoLinkProps> = (args) => (
  <LogoLink {...args} />
);

export const LogoLeft = Template.bind({});
export const LogoRight = Template.bind({});
LogoRight.args = {
  direction: 'right',
};
