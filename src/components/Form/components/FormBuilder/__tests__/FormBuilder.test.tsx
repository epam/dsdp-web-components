import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { FormioComponentName } from '#web-components/components/Form/types';
import { render, screen, fireEvent } from '#shared/utils/testUtils';
import FormBuilder from '../FormBuilder';

const store = vi.hoisted(() => ({
  formioProps: {} as any,
  fileArgs: null as any,
}));

vi.mock('@material-ui/core', async (orig) => {
  const mod = await orig();
  return {
    ...mod,
    makeStyles: () => () => ({ container: 'containerClass' }),
  };
});

vi.mock('@material-ui/core/styles', () => ({
  __esModule: true,
  useTheme: () => ({ themeToken: 'mockTheme' }),
}));

vi.mock('#web-components/components/Formio/FormBuilder', () => ({
  __esModule: true,
  default: (props: any) => {
    store.formioProps = props;
    const { options } = props;
    const b = options?.builder || {};
    const cb = b.customBasic || {};
    const ca = b.customAdvanced || {};
    const cp = b.customPremium || {};
    const ef = options?.editForm || {};
    const phone = ef[FormioComponentName.phoneNumber] || [];
    const phoneTabs = Array.isArray(phone) ? phone.map((x: any) => x.tab).join(',') : '';
    const hasTfLatest = cb.components?.[FormioComponentName.textfieldLatest] ? 'true' : 'false';
    const hasDay = ca.components?.[FormioComponentName.day] ? 'true' : 'false';
    const hasEmail = cp.components?.[FormioComponentName.email] ? 'true' : 'false';

    return (
      <div
        data-xpath="formio-builder"
        data-file-max-size={options?.fileMaxSize || ''}
        data-file-max-total-size={options?.fileMaxTotalSize || ''}
        data-i18n={options?.i18n ? 'yes' : 'no'}
        data-invalid-msg={options?.invalidComponentValueMessage || ''}
        data-lang={options?.language || ''}
        data-has-form={props.form ? 'yes' : 'no'}
        data-builder-data={String(b.data)}
        data-builder-layout={String(b.layout)}
        data-builder-premium={String(b.premium)}
        data-builder-basic={String(b.basic)}
        data-builder-advanced={String(b.advanced)}
        data-custom-basic-title={cb.title || ''}
        data-custom-advanced-title={ca.title || ''}
        data-custom-premium-title={cp.title || ''}
        data-has-textfield-latest={hasTfLatest}
        data-has-day={hasDay}
        data-has-email={hasEmail}
        data-editform-phone-tabs={phoneTabs}
      >
        <button
          type="button"
          data-xpath="trigger-change"
          onClick={() => props.onChange?.({ _id: '1' })}
        />
      </div>
    );
  },
}));

vi.mock('#web-components/components/Form/FileService', () => ({
  __esModule: true,
  default: class FileService {
    constructor(args: any) {
      store.fileArgs = args;
    }
  },
}));

vi.mock('#web-components/utils', () => ({
  __esModule: true,
  editForm: (tab: string, cfg: unknown) => ({ tab, cfg }),
}));

describe('FormBuilder', () => {
  const localization = {
    basicTitle: 'Basic',
    advancedTitle: 'Advanced',
    premiumTitle: 'Premium',
    autocompleteDescription: 'desc',
    invalidComponentValueMessage: 'invalid',
  };
  const i18n = { bundle: { any: 'bundle' } } as any;
  const formSchema = { components: [] };

  beforeEach(() => {
    store.formioProps = {};
    store.fileArgs = null;
  });

  it('renders container and passes options, builder and editForm configuration', () => {
    const onChange = vi.fn();
    render(
      <FormBuilder
        formSchema={formSchema}
        onChange={onChange}
        language="en"
        localization={localization}
        fileServiceNonSupport={false}
        fileMaxSize="10MB"
        fileMaxTotalSize="20MB"
        i18n={i18n}
      />,
    );

    const wrapper = screen.getByText((_, el) => !!el && el.className.includes('bootstrapFormStyles containerClass'));
    expect(wrapper).toBeInTheDocument();

    const fb = screen.getByTestId('formio-builder');
    expect(fb).toHaveAttribute('data-file-max-size', '10MB');
    expect(fb).toHaveAttribute('data-file-max-total-size', '20MB');
    expect(fb).toHaveAttribute('data-i18n', 'yes');
    expect(fb).toHaveAttribute('data-invalid-msg', 'invalid');
    expect(fb).toHaveAttribute('data-lang', 'en');

    expect(fb).toHaveAttribute('data-has-form', 'yes');
    const trigger = screen.getByTestId('trigger-change');
    fireEvent.click(trigger);
    expect(onChange).toHaveBeenCalled();

    expect(fb).toHaveAttribute('data-builder-data', 'false');
    expect(fb).toHaveAttribute('data-builder-layout', 'false');
    expect(fb).toHaveAttribute('data-builder-premium', 'false');
    expect(fb).toHaveAttribute('data-builder-basic', 'false');
    expect(fb).toHaveAttribute('data-builder-advanced', 'false');

    expect(fb).toHaveAttribute('data-custom-basic-title', localization.premiumTitle);
    expect(fb).toHaveAttribute('data-custom-advanced-title', localization.advancedTitle);
    expect(fb).toHaveAttribute('data-has-textfield-latest', 'true');
    expect(fb).toHaveAttribute('data-has-day', 'true');

    expect(fb).toHaveAttribute('data-editform-phone-tabs', 'display,validation');

    expect(store.fileArgs).toEqual({
      i18n,
      fileMaxSize: '10MB',
      fileMaxTotalSize: '20MB',
      displayFilePreview: false,
    });
  });

  it('forwards fileServiceNonSupport to FileService and includes i18n bundle', () => {
    render(
      <FormBuilder
        formSchema={formSchema}
        onChange={vi.fn()}
        language="en"
        localization={localization}
        fileServiceNonSupport
        i18n={i18n}
      />,
    );
    expect(store.fileArgs.displayFilePreview).toBe(true);
    const fb = screen.getByTestId('formio-builder');
    expect(fb).toHaveAttribute('data-i18n', 'yes');
  });
});
