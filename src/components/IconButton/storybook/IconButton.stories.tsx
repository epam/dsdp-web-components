import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import CloseIcon from '@material-ui/icons/Close';
import IconButton, { IconButtonProps } from '../IconButton';

export default {
  title: 'Components/Controls/Buttons/IconButton',
  component: IconButton,
  args: {
    children: <CloseIcon />,
  },
} as Meta;

const Template: StoryFn<IconButtonProps> = (args) => <IconButton {...args} />;

export const Enabled = Template.bind({});

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};

export const LargeSize = Template.bind({});
LargeSize.args = {
  size: 'large',
};

export const MediumSize = Template.bind({});
MediumSize.args = {
  size: 'medium',
};

export const SmallSize = Template.bind({});
SmallSize.args = {
  size: 'small',
};
