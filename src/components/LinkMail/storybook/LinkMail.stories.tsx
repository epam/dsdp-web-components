import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import LinkMail from '../LinkMail';

export default {
  title: 'Components/LinkMail',
  component: LinkMail,
} as Meta;

const Template: StoryFn = () => (
  <LinkMail email="test@test.com" subject="Subject" body="Some text body" />
);

export const Primary = Template.bind({});
