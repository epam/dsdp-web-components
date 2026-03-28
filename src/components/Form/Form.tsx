import { makeStyles } from '@material-ui/core';
import React, { useMemo, useCallback } from 'react';
import isEmpty from 'lodash/isEmpty';
import get from 'lodash/get';
import fp from 'lodash/fp';
import type { FormI18n, FormInstance } from '#web-components/types/form';

import Grid from '#web-components/components/Grid';
import FormioForm from './components/FormioForm';
import ValidationMessages from './components/ValidationMessages';
import {
  allowLocalDevFileUpload,
  disableComponentDataCache,
  prepareSubmissions,
  sanitizeComponent,
  transformComponents,
} from './utils';
import {
  CommonComponentFields, FormComponent, FormSubmission, FormValidationError,
} from './types';

import styles from './Form.styles';
import { ValidationMessagesProps } from './components/ValidationMessages/ValidationMessages';

export interface Props {
  onSubmit: (submission: FormSubmission) => void;
  onChange?: (submission: FormSubmission) => void;
  language: string,
  components?: Array<FormComponent>;
  submissionData?: FormSubmission | null;
  validationErrors?: Array<FormValidationError>;
  readOnly?: boolean;
  parentPath?: string;
  parent?: CommonComponentFields;
  validationMessagesProps?: ValidationMessagesProps;
  evalContext?: Record<string, unknown>;
  fileServiceNonSupport?: boolean;
  onCustomEvent?: (options: { type: string, data: FormSubmission }) => void;
  componentsTransformer?: (component: FormComponent) => FormComponent;
  formRef?: React.Ref<unknown>;
  onDirtyChange?: (status?: boolean) => void;
  fileMaxSize?: string,
  fileMaxTotalSize?: string,
  blackList?: string[],
  skipSubmissionTransformations?: boolean;
  invalidComponentValueMessage?: string;
  i18n: FormI18n,
  onFormReady?: (formRef: FormInstance) => void;
}

const useStyles = makeStyles(styles, { name: 'Form' });

export default function Form({
  language,
  components: componentsProps = [],
  onSubmit,
  submissionData,
  validationErrors = [],
  readOnly = false,
  validationMessagesProps = {},
  evalContext,
  onCustomEvent,
  parentPath,
  fileServiceNonSupport,
  componentsTransformer = (c) => c,
  onChange,
  formRef,
  onDirtyChange,
  fileMaxSize,
  fileMaxTotalSize,
  blackList,
  skipSubmissionTransformations,
  parent,
  invalidComponentValueMessage,
  i18n,
  onFormReady,
}: Props) {
  const classes = useStyles();
  const messages = validationErrors
    .filter(({ message }) => !!message)
    .map(({ message }) => message) as Array<string>;
  const submission = !isEmpty(submissionData?.data) ? submissionData : undefined;
  const components = useMemo(() => {
    const transformer = fp.compose(
      disableComponentDataCache,
      allowLocalDevFileUpload,
      sanitizeComponent,
      componentsTransformer,
    );

    return transformComponents(componentsProps, transformer);
  }, [componentsTransformer, componentsProps]);

  const handleSubmit = useCallback((formSubmission: FormSubmission) => {
    const formData = skipSubmissionTransformations
      ? formSubmission
      : prepareSubmissions(components, formSubmission, { isFormData: true }) || { data: {} };
    onSubmit({
      ...formData,
      storageData: get(
        prepareSubmissions(components, formSubmission, { forStorage: true, isFormData: true }),
        'data',
        {},
      ),
    });
  }, [components, onSubmit, skipSubmissionTransformations]);

  const handleCustomEvent = useCallback((options: { type: string, data?: Record<string, unknown> }) => {
    const formData = skipSubmissionTransformations
      ? { data: options.data || {} }
      : prepareSubmissions(components, { data: options.data || {} }, { isFormData: true }) as FormSubmission;
    if (onCustomEvent) {
      onCustomEvent({
        data: {
          ...formData,
          storageData: get(
            prepareSubmissions(components, { data: options.data || {} }, { forStorage: true, isFormData: true }),
            'data',
            {},
          ),
        },
        type: options.type,
      });
    }
  }, [components, onCustomEvent, skipSubmissionTransformations]);

  const preparedSubmissionData = useMemo(
    () => {
      if (skipSubmissionTransformations) {
        return submission;
      }
      return prepareSubmissions(components, submission);
    },
    [components, submission, skipSubmissionTransformations],
  );

  return (
    <div className={classes.root}>
      <Grid container>
        <Grid item xs={12} tabletL={8}>
          <ValidationMessages messages={messages} {...validationMessagesProps} />
        </Grid>
      </Grid>
      {
        components.length ? (
          <FormioForm
            // key is needed for preventing to submit form multiple times while complete task
            key={messages.length}
            formRef={formRef}
            components={components}
            readOnly={readOnly}
            onSubmit={handleSubmit}
            onCustomEvent={handleCustomEvent}
            submission={preparedSubmissionData}
            language={language}
            evalContext={evalContext}
            parentPath={parentPath}
            parent={parent}
            fileServiceNonSupport={fileServiceNonSupport}
            onChange={onChange}
            onDirtyChange={onDirtyChange}
            fileMaxSize={fileMaxSize}
            fileMaxTotalSize={fileMaxTotalSize}
            blackList={blackList}
            invalidComponentValueMessage={invalidComponentValueMessage}
            i18n={i18n}
            onFormReady={onFormReady}
          />
        ) : ''
      }
    </div>
  );
}
