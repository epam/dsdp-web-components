import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import SearchInput from '#web-components/components/SearchInput';
import * as Icons from '../index';

export default {
  title: 'Icons/Icons',
  component: () => null,
  args: {
    size: 24,
  },
  decorators: [
    (Template) => (
      <div
        style={{
          maxWidth: '100%',
          display: 'flex',
          flexWrap: 'wrap',
        }}
      >
        <Template />
      </div>
    ),
  ],
} as Meta;

const Template: StoryFn = (arg) => {
  const [search, setSearch] = React.useState('');
  return (
    <>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        marginBottom: '20px',
      }}
      >
        <SearchInput
          placeholder="Search icons..."
          value={search}
          onSearch={(value) => setSearch(value?.toString() || '')}
          dropdown={false}
          clearIcon
        />
      </div>
      {Object.entries(Icons)
        // emoji icons are just wrapper for emoji characters
        // .filter(([name]) => name !== 'EmojiIcon')
        .filter(([name]) => name.toLowerCase().includes(search.toLowerCase()))
        .map(([name, Icon]) => (
          <div
            key={name}
            style={{
              margin: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignContent: 'center',
              justifyContent: 'center',
              padding: '10px',
              border: '1px solid lightblue',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                flex: 1,
                margin: '10px',
                display: 'flex',
                flexBasis: 0,
                alignContent: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon {...arg}>😊</Icon>
            </div>
            <div style={{ flex: 1, alignContent: 'center' }}>
              {Object.keys(Icons).findIndex((key) => key === name) + 1} - {name}
            </div>
          </div>
        ))}
    </>
  );
};

export const Gallery = Template.bind({});
Gallery.args = {
  size: 24,
};
