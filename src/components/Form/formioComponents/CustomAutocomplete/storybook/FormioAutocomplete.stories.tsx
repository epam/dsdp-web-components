import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';

import Form, { Props } from '#web-components/components/Form/Form';
import FormioModule from '#web-components/components/Form/FormioModule';
import { FormI18n } from '#web-components/types/form';
import allInOneForm from './select-test-form.json';
// Due to a bug in the storybook all components in formioModule should have a separate export default statement
// more description and workaround is here https://github.com/storybookjs/storybook/issues/11419#issuecomment-658969643
Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/Autocomplete',
  component: Form,
  args: {
    i18n: { language: 'en', t: (key: string) => key, bundle: { en: {} } } as FormI18n,
    language: 'en',
    components: allInOneForm.components,
  },
  argTypes: { onSubmit: { action: 'onSubmit' } },
} as Meta;

export const Template: StoryFn<Props> = (args) => <Form {...args} />;
