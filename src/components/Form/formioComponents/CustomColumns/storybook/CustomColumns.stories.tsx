import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';

import Form, { Props } from '#web-components/components/Form/Form';
import { FormComponent, FormSubmission } from '#web-components/components/Form/types';
import FormioModule from '#web-components/components/Form/FormioModule';
import columnsForm from './columns-latest.json';
// Due to a bug in the storybook all components in formioModule should have a separate export default statement
// more description and workaround is here https://github.com/storybookjs/storybook/issues/11419#issuecomment-658969643
Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/Columns',
  component: Form,
  args: {
    i18n: { language: 'en' },
    // eslint-disable-next-line no-console
    onSubmit: (submission: FormSubmission) => console.log(submission),
  },
} as Meta;

const Template: StoryFn<Props> = (args) => <Form {...args} />;
export const ColumnsWithTextfield = Template.bind({});

ColumnsWithTextfield.args = {
  components: columnsForm.components as unknown as FormComponent[],
};
