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

import { NAVIGATION_CODE, NAVIGATION_PATH } from './constants';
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
  disableFileDownload?: boolean;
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

// keys the platform itself adds to submission data (navigation buttons, edit grid actions)
const RESERVED_DATA_KEYS = new Set<string>([NAVIGATION_CODE, NAVIGATION_PATH, 'componentKey']);

type NestedComponentContainer = { components?: Array<FormComponent> };

const collectComponentKeys = (
  components: Array<FormComponent>,
  keys: Set<string> = new Set(),
): Set<string> => {
  components.forEach((component) => {
    if (!component) {
      return;
    }

    if (component.key && component.input !== false) {
      keys.add(component.key);
    }

    const columns: unknown = get(component, 'columns');
    const rows: unknown = get(component, 'rows');
    const nested = [
      component,
      ...(Array.isArray(columns) ? columns : []),
      ...(Array.isArray(rows) ? rows.filter(Array.isArray).flat() : []),
    ] as Array<NestedComponentContainer | undefined>;

    nested.forEach((container) => {
      if (Array.isArray(container?.components)) {
        collectComponentKeys(container.components, keys);
      }
    });
  });

  return keys;
};

/**
 * Form.io sends back its whole data object, including values the business process pre-populated
 * only for display (e.g. `errorMessage` rendered by a content component). The form validation service
 * rejects top-level keys that are not form components, so keep only component keys here.
 * Submissions with an action code are passed through unchanged: the backend does not validate them
 * and business processes may read non-component keys from them.
 * Nested forms (e.g. the edit grid row modal) are passed through too: only top-level keys are validated,
 * and row data carries keys that have no component in the row form (e.g. `_selection_field`, row ids).
 */
const pickFormComponentData = (
  componentKeys: Set<string>,
  data: Record<string, unknown> | null | undefined,
  isNestedForm = false,
): Record<string, unknown> => {
  if (!data) {
    return {};
  }

  if (isNestedForm || data[NAVIGATION_CODE]) {
    return data;
  }

  return Object.fromEntries(
    Object.entries(data).filter(([key]) => componentKeys.has(key) || RESERVED_DATA_KEYS.has(key)),
  );
};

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
  disableFileDownload,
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
  const componentKeys = useMemo(() => collectComponentKeys(components), [components]);
  const isNestedForm = !!parent;

  const handleSubmit = useCallback((formSubmission: FormSubmission) => {
    const filteredSubmission = {
      ...formSubmission,
      data: pickFormComponentData(componentKeys, formSubmission.data, isNestedForm),
    };

    const formData = skipSubmissionTransformations
      ? filteredSubmission
      : prepareSubmissions(components, filteredSubmission, { isFormData: true }) || { data: {} };
    onSubmit({
      ...formData,
      storageData: get(
        prepareSubmissions(components, filteredSubmission, { forStorage: true, isFormData: true }),
        'data',
        {},
      ),
    });
  }, [components, componentKeys, isNestedForm, onSubmit, skipSubmissionTransformations]);

  const handleCustomEvent = useCallback((options: { type: string, data?: Record<string, unknown> }) => {
    const filteredSubmission = { data: pickFormComponentData(componentKeys, options.data, isNestedForm) };

    const formData = skipSubmissionTransformations
      ? filteredSubmission
      : prepareSubmissions(components, filteredSubmission, { isFormData: true }) as FormSubmission;
    if (onCustomEvent) {
      onCustomEvent({
        data: {
          ...formData,
          storageData: get(
            prepareSubmissions(components, filteredSubmission, { forStorage: true, isFormData: true }),
            'data',
            {},
          ),
        },
        type: options.type,
      });
    }
  }, [components, componentKeys, isNestedForm, onCustomEvent, skipSubmissionTransformations]);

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
            disableFileDownload={disableFileDownload}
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
