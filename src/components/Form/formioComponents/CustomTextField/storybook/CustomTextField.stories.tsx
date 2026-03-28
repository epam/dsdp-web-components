import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form, { Props } from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import {
  components,
  withCalculatedValue,
  withCondition,
  withPrefixAndSuffix,
} from './constants';

Formio.use(FormioModule);

export default {
  title: 'Components/CustomFormioComponents/TextField',
  component: Form,
  args: {
    components,
    language: 'en',
    argTypes: { onSubmit: { action: 'onSubmit' } },
  },
} as Meta;

const Template: StoryFn<Props> = (args) => <Form {...args} />;

export const Default = Template.bind({});

export const CalculatedValue = Template.bind({});
CalculatedValue.args = {
  components: withCalculatedValue as FormComponent[],
};

export const Condition = Template.bind({});
Condition.args = {
  components: withCondition as FormComponent[],
};
export const PrefixAndSuffix = Template.bind({});
PrefixAndSuffix.args = {
  components: withPrefixAndSuffix as unknown as FormComponent[],
};
