import { makeStyles } from '@material-ui/core';
import React, { useCallback } from 'react';
import Button, { ButtonVariants } from '#web-components/components/Button';
import Typography, { TypographyProps } from '#web-components/components/Typography';
import StandardLayout, { StandardLayoutProps } from '#web-components/components/Layouts/Standard';
import { ErrorInfo } from '#web-components/types/common';
import LogoLink from '#web-components/components/Navbar/components/LogoLink';
import { ArrowLeftIcon } from '#web-components/components/Icons';
import InlineButton from '#web-components/components/InlineButton';
import FlashMessage, { ViewType } from '#web-components/components/FlashMessage';
import type { FlashMessageProps } from '#web-components/components/FlashMessage';
import SystemErrorDescription from '#web-components/components/Layouts/Error/components/SystemErrorDescription';
import EmailSupportError from '#web-components/components/Layouts/Error/components/EmailSupportError';
import Grid from '#web-components/components/Grid';
import styles from './ErrorLayout.styles';

interface ErrorLayoutProps {
  error: ErrorInfo,
  reloadButtonCaption: string,
  defaultErrorTitle: string,
  defaultBackLinkTitle: string,
  defaultMessage: string,
  defaultDescription: string,
  onBackLinkClick: (path?: string) => void,
  navLinkComponent: React.ElementType,
  appTitle: string,
  registryName?: string;
  registryFullName?: string;
  homePath: string,
  logoIcon: React.ReactNode;
  systemError?: {
    title: string;
    fields: {
      name: string,
      value: string,
    }[],
  };
  supportEmail?: {
    title: string,
    description: string,
    email: string,
    subject: string,
    body: string
  },
  topbar?: React.ReactNode;
  footer?: React.ReactNode;
  iconsComponent?: FlashMessageProps['iconsComponent'];
  buttonVariant?: ButtonVariants;
  customClasses?: StandardLayoutProps['customClasses'];
  sideBarContentCustomClasses?: StandardLayoutProps['sideBarContentCustomClasses'];
  topBarCustomClasses?: StandardLayoutProps['topBarCustomClasses'];
  className?: string;
  subHeaderVariant?: TypographyProps['variant'];
  errorLayoutClasses?: Partial<ReturnType<typeof useStyles>>;
}

const useStyles = makeStyles(styles, { name: 'ErrorLayout' });

export default function ErrorLayout({
  error: {
    message,
    componentProps = {},
  },
  reloadButtonCaption,
  defaultErrorTitle,
  defaultBackLinkTitle,
  defaultMessage,
  defaultDescription,
  onBackLinkClick,
  navLinkComponent,
  appTitle,
  registryName,
  registryFullName,
  homePath,
  systemError,
  supportEmail,
  logoIcon,
  topbar,
  footer,
  iconsComponent,
  buttonVariant,
  customClasses,
  sideBarContentCustomClasses,
  topBarCustomClasses,
  className,
  subHeaderVariant = 'h4',
  errorLayoutClasses,
}: Readonly<ErrorLayoutProps>) {
  const classes = useStyles({ classes: errorLayoutClasses });

  const backLinkTitle = componentProps.backLinkTitle || defaultBackLinkTitle;
  const backLinkPath = componentProps.backLink || homePath;
  const { hasRefreshBtn, hideNavigation } = componentProps;

  const handleBackLinkClick = useCallback(() => {
    onBackLinkClick(backLinkPath);
  }, [backLinkPath, onBackLinkClick]);

  const reloadPage = useCallback(() => {
    window.location.reload();
  }, []);

  return (
    <StandardLayout
      title={componentProps.title || defaultErrorTitle}
      registryName={registryName}
      registryFullName={registryFullName}
      backLink={{
        title: backLinkTitle,
        path: backLinkPath,
        RouterNavLink: navLinkComponent,
      }}
      sidebar={{
        logo: <LogoLink
          appTitle={appTitle}
          homePath="/"
          direction="left"
          logoIcon={logoIcon}
          navLinkComponent={navLinkComponent}
        />,
      }}
      topbar={topbar}
      footer={footer}
      showNavigation
      customClasses={customClasses}
      sideBarContentCustomClasses={sideBarContentCustomClasses}
      topBarCustomClasses={topBarCustomClasses}
      className={className}
    >
      <Grid container className={classes.root}>
        <Grid item xs={12} tabletL={8}>
          <Typography variant={subHeaderVariant}>
            {message || defaultMessage}
          </Typography>
          <Typography variant="textRegular" className={classes.description}>
            {componentProps.description || defaultDescription}
          </Typography>

          {(systemError && supportEmail) && (
          <div className={classes.systemError}>
            <FlashMessage
              viewType={ViewType.plain}
              status="service"
              title={systemError.title}
              xpathConfig={{ titleBlock: 'systemError.title' }}
              size="small"
              iconsComponent={iconsComponent}
              message={(
                <SystemErrorDescription
                  fields={systemError.fields}
                />
              )}
            />
            <FlashMessage
              className={classes.supportEmail}
              viewType={ViewType.plain}
              status="warning"
              title={supportEmail.title}
              size="small"
              iconsComponent={iconsComponent}
              message={(
                <EmailSupportError
                  description={supportEmail.description}
                  mail={{
                    email: supportEmail.email,
                    subject: supportEmail.subject,
                    body: supportEmail.body,
                  }}
                  errorData={systemError.fields}
                />
              )}
            />
          </div>
          )}

          {hasRefreshBtn ? (
            <>
              <Button onClick={reloadPage} className={classes.button} size="large">
                {reloadButtonCaption}
              </Button>
              {!hideNavigation && (
                buttonVariant ? (
                  <Button
                    onClick={handleBackLinkClick}
                    className={classes.button}
                    size="large"
                    variant={buttonVariant}
                  >
                    {backLinkTitle}
                  </Button>
                ) : (
                  <InlineButton
                    size="large"
                    leftIcon={<ArrowLeftIcon />}
                    to={backLinkPath}
                    component={navLinkComponent}
                    classes={{ link: classes.link }}
                  >
                    {backLinkTitle}
                  </InlineButton>
                )
              )}
            </>
          ) : (
            <Button onClick={handleBackLinkClick} className={classes.button} size="large" variant={buttonVariant}>
              {backLinkTitle}
            </Button>
          )}
        </Grid>
      </Grid>
    </StandardLayout>
  );
}
