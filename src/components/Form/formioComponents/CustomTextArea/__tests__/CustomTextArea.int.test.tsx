import {
  vi, describe, it, expect,
} from 'vitest';
import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen, waitFor } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const textarea = {
  label: 'Text Area',
  autoExpand: false,
  tableView: true,
  key: 'textareaLatest',
  type: 'textareaLatest',
  input: true,
};

describe('CustomTextArea', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [textarea] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', async () => {
    render(<Form {...props} />);
    await waitFor(() => {
      const label = screen.getByLabelText('Text Area');
      expect(label).toBeInTheDocument();
    });
  });
});
