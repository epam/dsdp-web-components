import { makeStyles } from '@material-ui/core';
import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import Container from '../Container';
import styles from './Container.stories.styles';

const useStyles = makeStyles(styles, { name: 'ContainerStory' });

export default {
  title: 'Components/Container',
  component: Container,
} as Meta;

const Template: StoryFn = (args) => {
  const classes = useStyles();
  return <Container><div className={classes.content} {...args}> Content </div></Container>;
};

export const Primary = Template.bind({});
