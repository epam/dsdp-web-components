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

const textfield = {
  label: 'Text Field',
  tableView: true,
  key: 'textfieldLatest',
  type: 'textfieldLatest',
  input: true,
};

describe('CustomTextField', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [textfield] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', async () => {
    render(<Form {...props} />);
    await waitFor(() => {
      const label = screen.getByRole('textbox', { name: 'Text Field' });
      expect(label).toBeInTheDocument();
    });
  });
});
