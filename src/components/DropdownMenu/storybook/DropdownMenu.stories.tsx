import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import DropdownMenu, { DropdownMenuProps } from '../DropdownMenu';
import MenuItem from '../../MenuList/components/MenuItem';

export default {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  args: { },
} as Meta;

const Template: StoryFn<DropdownMenuProps> = (args) => (
  <DropdownMenu
    {...args}
    triggerElement={(
      <div>Header</div>
    )}
  >
    <div>
      <MenuItem onClick={() => {}}>
        Item1
      </MenuItem>
      <MenuItem onClick={() => {}}>
        Item2
      </MenuItem>
      <MenuItem>
        Item3 Plain
      </MenuItem>
    </div>
  </DropdownMenu>
);

export const Default = Template.bind({});
