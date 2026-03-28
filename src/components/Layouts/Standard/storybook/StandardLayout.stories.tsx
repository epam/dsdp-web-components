import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import LogoLink from '#web-components/components/Navbar/components/LogoLink';
import NavLink from '#web-components/components/Navbar/components/NavLink';
import AccountMenu from 'components/AccountMenu';
import StandardLayout from '../StandardLayout';

export default {
  title: 'Components/Layouts/StandardLayout',
  component: StandardLayout,
} as Meta;

function ListNavLink() {
  return (<NavLink name="home" to="/" component={() => null} />);
}

const Template: StoryFn = (args) => (
  <StandardLayout
    sidebar={{
      logo: <LogoLink
        appTitle="App
        title"
        homePath="/"
        direction="left"
        logoIcon={<svg />}
        navLinkComponent={() => null}
      />,
      navLinks: ListNavLink(),
      menu: <AccountMenu
        name="name"
        shortName="shortName"
        xPath={{ logout: '' }}
        onLogoutClick={() => undefined}
        onProfileClick={() => undefined}
        profileLabel="profile"
        logoutLabel="logout"
        linkComponent="a"
        profilePath="/"
      />,
    }}
    showNavigation
    loader={<svg />}
    title="Page title"
    description="Description"
    registryName="Registry name"
    registryFullName="Registry full name"
    {...args}
  >
    Content
  </StandardLayout>
);

export const Primary = Template.bind({});
