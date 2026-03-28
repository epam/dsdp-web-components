import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Box } from '@material-ui/core';
import Tooltip, { TooltipProps } from '../Tooltip';

export default {
  title: 'Components/Page Elements/Tooltip',
  component: Tooltip,
} as Meta;

const Template: StoryFn<TooltipProps> = (args) => (
  <Tooltip {...args} />
);

export const Primary = Template.bind({});
Primary.args = {
  // eslint-disable-next-line max-len
  title: 'Lorem ipsum dolor sit amet, qui ut alia elit delicatissimi. Nec ne ubique electram, pro tota fugit munere ea, vis nominati assueverit scribentur et. Ad quidam aliquid vim, in eum commodo dolorem tacimates, eu dicta oporteat assueverit pri. Vix an malorum minimum probatus. Ut quando noluisse facilisis his. Vim no graeci timeam sententiae.',
  children: <Box>Component with tooltip</Box>,
};
