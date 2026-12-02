import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Tag from '../Tag';

export default {
  title: 'Components/Tag',
  component: Tag,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined'],
    },
    disabled: { control: 'boolean' },
    forceHover: { control: 'boolean' },
    forcePressed: { control: 'boolean' },
  },
} as Meta<typeof Tag>;

const Template: StoryFn<typeof Tag> = (args) => <Tag {...args} />;

// ─── Filled ──────────────────────────────────────────────────────────────────

export const FilledEnabled = Template.bind({});
FilledEnabled.args = { variant: 'filled', children: 'Tag Label' };
FilledEnabled.storyName = 'Filled / Enabled';

export const FilledHovered = Template.bind({});
FilledHovered.args = { variant: 'filled', forceHover: true, children: 'Tag Label' };
FilledHovered.storyName = 'Filled / Hovered';

export const FilledPressed = Template.bind({});
FilledPressed.args = { variant: 'filled', forcePressed: true, children: 'Tag Label' };
FilledPressed.storyName = 'Filled / Pressed';

export const FilledDisabled = Template.bind({});
FilledDisabled.args = { variant: 'filled', disabled: true, children: 'Tag Label' };
FilledDisabled.storyName = 'Filled / Disabled';

// ─── Outlined ────────────────────────────────────────────────────────────────

export const OutlinedEnabled = Template.bind({});
OutlinedEnabled.args = { variant: 'outlined', children: 'Tag Label' };
OutlinedEnabled.storyName = 'Outlined / Enabled';

export const OutlinedHovered = Template.bind({});
OutlinedHovered.args = { variant: 'outlined', forceHover: true, children: 'Tag Label' };
OutlinedHovered.storyName = 'Outlined / Hovered';

export const OutlinedPressed = Template.bind({});
OutlinedPressed.args = { variant: 'outlined', forcePressed: true, children: 'Tag Label' };
OutlinedPressed.storyName = 'Outlined / Pressed';

export const OutlinedDisabled = Template.bind({});
OutlinedDisabled.args = { variant: 'outlined', disabled: true, children: 'Tag Label' };
OutlinedDisabled.storyName = 'Outlined / Disabled';

// ─── All States Overview ──────────────────────────────────────────────────────

export const AllStates: StoryFn<typeof Tag> = () => {
  const containerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'auto auto',
    gap: 16,
    alignItems: 'center',
    padding: 24,
  };
  const labelStyle: React.CSSProperties = {
    fontFamily: 'sans-serif',
    fontSize: 12,
    color: '#666',
    paddingBottom: 4,
  };
  const colStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    alignItems: 'flex-start',
  };

  return (
    <div style={containerStyle}>
      <div style={colStyle}>
        <span style={labelStyle}>Filled</span>
        <Tag variant="filled">Enabled</Tag>
        <Tag variant="filled" forceHover>Hovered</Tag>
        <Tag variant="filled" forcePressed>Pressed</Tag>
        <Tag variant="filled" disabled>Disabled</Tag>
      </div>
      <div style={colStyle}>
        <span style={labelStyle}>Outlined</span>
        <Tag variant="outlined">Enabled</Tag>
        <Tag variant="outlined" forceHover>Hovered</Tag>
        <Tag variant="outlined" forcePressed>Pressed</Tag>
        <Tag variant="outlined" disabled>Disabled</Tag>
      </div>
    </div>
  );
};
