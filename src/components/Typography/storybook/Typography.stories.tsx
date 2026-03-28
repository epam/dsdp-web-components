import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Divider from 'components/Divider';
import Typography from '../Typography';

export default {
  title: 'Components/Typography',
  component: Typography,
} as Meta;

const Template: StoryFn = () => (
  <>
    <Typography variant="h3">Headline</Typography>
    <Divider />
    <Typography variant="h1">h1</Typography>
    <Typography variant="h2">h2</Typography>
    <Typography variant="h3">h3</Typography>
    <Typography variant="h4">h4</Typography>
    <Typography variant="h5">h5</Typography>
    <Typography variant="h6">h6</Typography>
    <Typography variant="h7">h7</Typography>

    <Typography variant="h3">Text</Typography>
    <Divider />
    <Typography variant="textBig">Text-Big</Typography>
    <Typography variant="textBigCompact">Text-Big-compact</Typography>
    <Typography variant="textRegular">Text-Regular</Typography>
    <Typography variant="textRegularCompact">Text-Regular-compact</Typography>
    <Typography variant="textSmall">Text-Small</Typography>
    <Typography variant="textSmallCompact">Text-Small-compact</Typography>
    <Typography variant="textTiny">Text-Tiny</Typography>
    <Typography variant="textTinyCompact">Text-Tiny-compact</Typography>

    <Typography variant="h3">Accent</Typography>
    <Divider />
    <Typography variant="accentXL">Accent-Big</Typography>
    <Typography variant="accentBig">Accent-Big</Typography>
    <Typography variant="accentBigCompact">Accent-Big-compact</Typography>
    <Typography variant="accentRegular">Accent-Regular</Typography>
    <Typography variant="accentRegularCompact">Accent-Regular-compact</Typography>
    <Typography variant="accentSmall">Accent-Small</Typography>
    <Typography variant="accentSmallCompact">Accent-Small-compact</Typography>
    <Typography variant="accentTiny">Accent-Tiny</Typography>
    <Typography variant="accentTinyCompact">Accent-Tiny-compact</Typography>

  </>
);

export const Primary = Template.bind({});
