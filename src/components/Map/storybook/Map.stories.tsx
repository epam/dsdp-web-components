import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Map, { MapProps } from '../Map';

export default {
  title: 'Components/Map',
  component: Map,
  args: {
    layerConfigList: [{
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      name: 'OpenStreetMap',
    }],
  },
} as Meta;

const Template: StoryFn<MapProps> = (args: MapProps) => (
  <Map {...args} />
);

export const Primary = Template.bind({});
