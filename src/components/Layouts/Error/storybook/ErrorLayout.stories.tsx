import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import ErrorLayout from '../ErrorLayout';

export default {
  title: 'Components/Layouts/ErrorLayout',
  component: ErrorLayout,
} as Meta;

const Template: StoryFn = (args) => (
  <ErrorLayout
    error={{ componentProps: { hasRefreshBtn: true, hideNavigation: false } }}
    appTitle="appTitle"
    registryName="Registry name"
    registryFullName="Registry full name"
    defaultBackLinkTitle="Back to home"
    defaultDescription="error description"
    defaultErrorTitle="Error title"
    defaultMessage="Error message"
    reloadButtonCaption="reloadButtonCaption"
    homePath="/home"
    navLinkComponent={({ children }) => children}
    onBackLinkClick={() => null}
    logoIcon={<svg />}
    {...args}
  />
);

const TemplateSystemError: StoryFn = (args) => (
  <ErrorLayout
    error={{}}
    appTitle="appTitle"
    registryName="Registry name"
    registryFullName="Registry full name"
    defaultBackLinkTitle="back"
    defaultDescription="error description"
    defaultErrorTitle="Error title"
    defaultMessage="Error message"
    reloadButtonCaption="reloadButtonCaption"
    homePath="/home"
    navLinkComponent={({ children }) => children}
    onBackLinkClick={() => null}
    systemError={{
      title: 'System error',
      fields: [
        {
          name: 'Trace ID',
          value: '66535da7-bc2b-4966-a9b8-d45642b4fb79',
        },
        {
          name: 'Page url',
          value: 'https://test.com',
        },
      ],
    }}
    supportEmail={{
      title: 'title',
      description: 'description',
      email: 'test@test.com',
      subject: 'Subject',
      body: 'Some text body',
    }}
    logoIcon={<svg />}
    {...args}
  />
);

export const Primary = Template.bind({});
export const WithSystemError = TemplateSystemError.bind({});
