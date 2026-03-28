import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form, { Props } from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import {
  components, withCustomDefaultValue, withCalculatedValue, withCondition,
} from './constants';

Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/Checkbox',
  component: Form,
  args: {
    components,
    language: 'en',
    argTypes: { onSubmit: { action: 'onSubmit' } },
  },
} as Meta;

const Template: StoryFn<Props> = (args) => <Form {...args} />;

export const Default = Template.bind({});

export const CustomDefaultValue = Template.bind({});
CustomDefaultValue.args = {
  components: withCustomDefaultValue as FormComponent[],
};

export const CalculatedValue = Template.bind({});
CalculatedValue.args = {
  components: withCalculatedValue as FormComponent[],
};

export const Condition = Template.bind({});
Condition.args = {
  components: withCondition as FormComponent[],
};
