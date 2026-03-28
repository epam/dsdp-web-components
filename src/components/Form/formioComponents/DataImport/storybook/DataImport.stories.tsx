import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';

import FormioModule from '#web-components/components/Form/FormioModule';
import Form, { Props } from '#web-components/components/Form/Form';

import { components } from './constants';

Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/DataImport',
  component: Form,
  args: {
    components,
    language: 'en',
    argTypes: { onSubmit: { action: 'onSubmit' } },
  },
} as Meta;

const Template: StoryFn<Props> = (args) => <Form {...args} />;

export const Default = Template.bind({});
