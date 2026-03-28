import {
  it, describe, expect, vi,
} from 'vitest';
import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen, waitFor } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const number = {
  label: 'Number',
  mask: false,
  tableView: false,
  delimiter: false,
  requireDecimal: false,
  inputFormat: 'plain',
  truncateMultipleSpaces: false,
  key: 'numberLatest',
  type: 'numberLatest',
  input: true,
};

describe('CustomNumber', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [number] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', async () => {
    render(<Form {...props} />);
    await waitFor(() => {
      const label = screen.getByLabelText('Number');
      expect(label).toBeInTheDocument();
    });
  });
});
