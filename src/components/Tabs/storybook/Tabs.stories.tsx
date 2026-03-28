import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import Tabs, { TabPanel } from '..';
import { TabsProps } from '../Tabs';

export default {
  title: 'Components/Navigation/Tab',
  component: Tabs,
  args: {
  },
} as Meta;

const Template: StoryFn<TabsProps> = (args) => (
  <Tabs {...args}>
    <TabPanel code="1" title="First Tab">
      <h3>Tab1 content</h3>
    </TabPanel>
    <TabPanel code="2" title="Second Tab">
      <h3>Tab2 content</h3>
    </TabPanel>
    <TabPanel code="2" title="Disabled Tab" disabled />
  </Tabs>
);

export const Main = Template.bind({});

Main.args = {
};
