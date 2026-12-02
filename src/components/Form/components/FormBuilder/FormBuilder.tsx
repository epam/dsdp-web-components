import React, { useRef, useMemo } from 'react';
import FormioFormBuilder from '#web-components/components/Formio/FormBuilder';
import { makeStyles } from '@material-ui/core';
import { useTheme } from '@material-ui/core/styles';
import { Form, FormioComponentName } from '#web-components/components/Form/types';
import { editForm } from '#web-components/utils';
import FileService from '#web-components/components/Form/FileService';
import { FormI18n } from '#web-components/types/form';
import FormStyles from '../FormStyles';
import styles from './FormBuilder.styles';
import './styles.scss';

const EXPERIMENTAL_COMPONENT_NAMES: Array<FormioComponentName> = [
  FormioComponentName.day,
  FormioComponentName.htmlelement,
  FormioComponentName.phoneNumber,
  FormioComponentName.address,
  FormioComponentName.time,
  FormioComponentName.currency,
  FormioComponentName.hidden,
  FormioComponentName.resource,
  FormioComponentName.form,
  FormioComponentName.selectboxes,
  FormioComponentName.container,
  FormioComponentName.datagrid,
  FormioComponentName.survey,
  FormioComponentName.panel,
  FormioComponentName.well,
  FormioComponentName.password,
];

// TODO: return this code after all LATEST components are tested
// const LEGACY_COMPONENT_NAMES: Array<FormioComponentName> = [
//   FormioComponentName.checkboxLegacy,
//   FormioComponentName.radioLegacy,
//   FormioComponentName.textfieldLegacy,
//   FormioComponentName.contentLegacy,
//   FormioComponentName.emailLegacy,
//   FormioComponentName.datetimeLegacy,
//   FormioComponentName.textareaLegacy,
// ];

export const LATEST_COMPONENT_NAMES: Array<FormioComponentName> = [
  FormioComponentName.datetimeLatest,
  FormioComponentName.selectLatest,
  FormioComponentName.fileLatest,
  FormioComponentName.checkboxLatest,
  FormioComponentName.radioLatest,
  FormioComponentName.textfieldLatest,
  FormioComponentName.numberLatest,
  FormioComponentName.emailLatest,
  FormioComponentName.contentLatest,
  FormioComponentName.textareaLatest,
  FormioComponentName.editgridLatest,
  FormioComponentName.fieldsetLatest,
  FormioComponentName.columnsLatest,
  FormioComponentName.tableLatest,
  FormioComponentName.button,
  FormioComponentName.code,
];

const experimentalComponentsConfig = Object.fromEntries(
  EXPERIMENTAL_COMPONENT_NAMES.map((key) => [key, true]),
);

const useStyles = makeStyles(styles, { name: 'FormBuilder' });

type FormSubmission = Form & {
  _id: string;
};

export interface FormBuilderProps {
  formSchema: { [key: string]: unknown }
  onChange: (submission: FormSubmission) => void;
  language: string,
  localization: {
    basicTitle: string,
    advancedTitle: string,
    premiumTitle: string,
    autocompleteDescription: string,
    invalidComponentValueMessage?: string,
  },
  fileServiceNonSupport?: boolean,
  fileMaxSize?: string,
  fileMaxTotalSize?: string,
  i18n: FormI18n,
  latestComponentNames?: Array<FormioComponentName>,
}

export default function FormBuilder({
  formSchema,
  onChange,
  language,
  localization,
  fileServiceNonSupport,
  fileMaxSize,
  fileMaxTotalSize,
  i18n,
  latestComponentNames = LATEST_COMPONENT_NAMES,
}: Readonly<FormBuilderProps>) {
  const classes = useStyles();
  const builder = useRef();
  const theme = useTheme();

  const options = useMemo(() => {
    const autocompleteOverride = editForm('display', [{
      key: 'autocomplete',
      placeholder: 'off',
      defaultValue: 'off',
      description: localization.autocompleteDescription,
      overrideEditForm: true,
    }]);

    const optionsLabelPositionIgnore = editForm('display', [{
      key: 'optionsLabelPosition',
      ignore: true,
    }]);

    const errorLabelIgnore = editForm('validation', [{
      key: 'errorLabel',
      ignore: true,
    }]);

    return {
      builder: {
        data: false,
        layout: false,
        premium: false,
        basic: false,
        advanced: false,
        customBasic: {
          title: localization.premiumTitle,
          default: true,
          weight: 0,
          components: Object.fromEntries(latestComponentNames.map((key) => [key, true])),
        },
        customAdvanced: {
          title: localization.advancedTitle,
          weight: 0,
          components: experimentalComponentsConfig,
        },
      },
      editForm: {
        [FormioComponentName.phoneNumber]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.number]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.numberLatest]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.password]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.currency]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.editgrid]: [errorLabelIgnore],
        [FormioComponentName.selectboxes]: [errorLabelIgnore, optionsLabelPositionIgnore],
        [FormioComponentName.select]: [errorLabelIgnore],
        [FormioComponentName.selectLegacy]: [errorLabelIgnore],
        [FormioComponentName.file]: [errorLabelIgnore],
        [FormioComponentName.container]: [errorLabelIgnore],
        [FormioComponentName.datagrid]: [errorLabelIgnore],
        [FormioComponentName.address]: [errorLabelIgnore],
        [FormioComponentName.day]: [errorLabelIgnore],
        [FormioComponentName.time]: [errorLabelIgnore],
        [FormioComponentName.resource]: [errorLabelIgnore],
        [FormioComponentName.survey]: [errorLabelIgnore],
        [FormioComponentName.signature]: [errorLabelIgnore],
        [FormioComponentName.checkboxLegacy]: [errorLabelIgnore],
        [FormioComponentName.radioLegacy]: [errorLabelIgnore],
        [FormioComponentName.datetimeLegacy]: [errorLabelIgnore],
        [FormioComponentName.emailLegacy]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.emailLatest]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.textfieldLegacy]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.textfieldLatest]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.textareaLegacy]: [autocompleteOverride, errorLabelIgnore],
        [FormioComponentName.textareaLatest]: [errorLabelIgnore],
      },
      language,
      theme,
    };
  }, [theme, language, localization, latestComponentNames]);

  return (
    <div className={`bootstrapFormStyles ${classes.container}`}>
      <FormStyles />
      <FormioFormBuilder
        form={formSchema}
        onChange={onChange}
        ref={builder}
        options={{
          ...options,
          fileMaxSize,
          fileMaxTotalSize,
          i18n: i18n.bundle,
          fileService: new FileService({
            i18n,
            fileMaxSize,
            fileMaxTotalSize,
            displayFilePreview: fileServiceNonSupport,
          }),
          invalidComponentValueMessage: localization.invalidComponentValueMessage,
        }}
      />
    </div>
  );
}
