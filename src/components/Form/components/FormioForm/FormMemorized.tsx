import React, {
  useCallback, useImperativeHandle, useMemo, useRef,
} from 'react';
import { Theme } from '@material-ui/core/styles';
import { debounce, get } from 'lodash';
import FileService from '#web-components/components/Form/FileService';
import { INITIAL_DATA_KEY } from '#web-components/components/Form/constants';
import { FormI18n, FormInstance } from '#web-components/types/form';
import Form from '#web-components/components/Formio/Form';
import { CommonComponentFields, FormComponent, FormSubmission } from '../../types';

const sanitizeConfig = {
  allowedTags: ['svg', 'path'],
  addTags: ['svg', 'path'],
  allowedAttr: ['d', 'transform', 'fill', 'viewBox', 'xmlns'],
  addAttr: ['d', 'transform', 'fill', 'viewBox', 'xmlns'],
};

const SUBMIT_TIMEOUT = 200;

interface Props {
  language: string,
  onSubmit: (submission: FormSubmission) => void;
  onChange?: (submission: FormSubmission) => void;
  onCustomEvent?: (options: { type: string, data?: Record<string, unknown> }) => void;
  components?: Array<FormComponent>;
  submission?: FormSubmission | null;
  readOnly?: boolean;
  evalContext?: Record<string, unknown>;
  parentPath?: string;
  parent?: CommonComponentFields;
  fileServiceNonSupport?: boolean;
  disableFileDownload?: boolean;
  formRef?: React.Ref<unknown>;
  handleOpenConfirm: (callBack: () => void, confirmationText: string) => void;
  theme: Theme;
  onDirtyChange?: (status?: boolean) => void;
  fileMaxSize?: string,
  fileMaxTotalSize?: string,
  blackList?: string[],
  invalidComponentValueMessage?: string,
  i18n: FormI18n,
  onFormReady?: (formRef: FormInstance) => void;
}

function FormMemorized({
  language,
  components,
  onSubmit,
  submission,
  readOnly,
  evalContext,
  onCustomEvent,
  parentPath,
  parent,
  fileServiceNonSupport,
  disableFileDownload,
  onChange,
  formRef,
  theme,
  handleOpenConfirm,
  onDirtyChange,
  fileMaxSize,
  fileMaxTotalSize,
  blackList,
  invalidComponentValueMessage,
  i18n,
  onFormReady,
}: Readonly<Props>) {
  const innerRef = useRef<FormInstance>();
  const prevPristine = useRef<boolean | undefined>(true);

  useImperativeHandle(formRef, () => innerRef.current);

  const handleChange = useCallback((args: FormSubmission, ...restArgs: unknown[]) => {
    onChange?.(args);
    if (get(restArgs, '[0].fromSubmission') === true) {
      return;
    }
    const formInstance = innerRef.current;
    const { pristine } = formInstance ?? {};
    const currentPristine = (pristine === undefined) ? true : pristine;
    if (currentPristine !== prevPristine.current) {
      onDirtyChange?.(!currentPristine);
    }
    prevPristine.current = currentPristine;
  }, [onChange, onDirtyChange]);

  const debouncedSubmit = useMemo(() => {
    return debounce(onSubmit, SUBMIT_TIMEOUT, { leading: true, trailing: false });
  }, [onSubmit]);

  const debouncedOnCustomEvent = useMemo(() => {
    if (onCustomEvent) {
      return debounce(onCustomEvent, SUBMIT_TIMEOUT, { leading: true, trailing: false });
    }
    return undefined;
  }, [onCustomEvent]);
  const handleFormReady = useCallback((instance: FormInstance) => {
    innerRef.current = instance;
    onFormReady?.(instance);
  }, [onFormReady]);

  return (
    <Form
      ref={innerRef}
      form={{ components }}
      options={{
        language,
        i18n: {
          [language]: i18n.bundle[language],
        },
        readOnly,
        sanitizeConfig,
        evalContext,
        theme,
        parentPath,
        parent,
        handleOpenConfirm,
        fileService: new FileService({
          fileMaxSize,
          fileMaxTotalSize,
          displayFilePreview: fileServiceNonSupport,
          i18n,
        }),
        blackList,
        [INITIAL_DATA_KEY]: submission?.data || {},
        invalidComponentValueMessage,
        disableFileDownload,
      }}
      onSubmit={debouncedSubmit}
      submission={submission ?? undefined}
      onCustomEvent={debouncedOnCustomEvent}
      onChange={handleChange}
      formReady={handleFormReady}
    />
  );
}

export default React.memo(FormMemorized);
