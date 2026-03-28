import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Icon from '#web-components/assets/icons/plus.svg?react';
import Button, { ButtonProps, ButtonVariants } from '../Button';

export default {
  title: 'Components/Controls/Buttons/Button',
  component: Button,
  args: {
    variant: ButtonVariants.primary,
  },
} as Meta;

const Template: StoryFn<ButtonProps> = (args) => (
  <div>
    <div style={{ marginBottom: '20px' }}>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} size="small">Small</Button>
      </div>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} disabled size="small">Small</Button>
      </div>
    </div>
    <div style={{ marginBottom: '20px' }}>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} size="medium">Medium</Button>
      </div>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} disabled size="medium">Medium</Button>
      </div>
    </div>
    <div style={{ marginBottom: '20px' }}>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} size="large">Large</Button>
      </div>
      <div style={{ marginBottom: '5px' }}>
        <Button {...args} disabled size="large">Large</Button>
      </div>
    </div>
  </div>
);

export const Primary = Template.bind({});
Primary.args = {
  variant: ButtonVariants.primary,
};

export const Secondary = Template.bind({});
Secondary.args = {
  variant: ButtonVariants.secondary,
};

export const Text = Template.bind({});
Text.args = {
  variant: ButtonVariants.text,
};

export const WithIcon = Template.bind({});
WithIcon.args = {
  startIcon: <Icon />,
  variant: ButtonVariants.text,
  disableRipple: true,
};
