/* eslint-disable max-len */
import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form, { Props } from '#web-components/components/Form/Form';
import {
  editGridComponents,
} from './constants';

// Due to a bug in the storybook all components in formioModule should have a separate export default statement
// more description and workaround is here https://github.com/storybookjs/storybook/issues/11419#issuecomment-658969643
Formio.use(FormioModule);
Formio.setBaseUrl('http://localhost:3002');

export default {
  title: 'Components/CustomFormioComponents/EditGrid',
  component: Form,
  args: {
    language: 'uk',
    components: editGridComponents,
    i18n: {
      t: (key: string) => key,
      bundle: {
        uk: {

        },
      },
    },
  },
  argTypes: { onSubmit: { action: 'onSubmit' } },
} as Meta;

export const Template: StoryFn<Props> = (args) => <Form {...args} />;
