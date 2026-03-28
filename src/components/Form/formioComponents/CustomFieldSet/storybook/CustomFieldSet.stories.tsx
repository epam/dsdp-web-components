import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form, { Props } from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { fieldSet as components, fieldSetCollapsible, fieldSetCollapsed } from './constants';

Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/Fieldset',
  component: Form,
  args: {
    components,
    language: 'uk',
    argTypes: { onSubmit: { action: 'onSubmit' } },
  },
} as Meta;

const Template: StoryFn<Props> = (args) => <Form {...args} />;

export const Default = Template.bind({});
export const Collapsible = Template.bind({});
Collapsible.args = {
  components: fieldSetCollapsible as FormComponent[],
};
export const Collapsed = Template.bind({});
Collapsed.args = {
  components: fieldSetCollapsed as FormComponent[],
};
