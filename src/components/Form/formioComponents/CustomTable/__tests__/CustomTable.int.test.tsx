import React from 'react';
import { Formio } from '#web-components/components/Formio';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen } from '#shared/utils/testUtils';
import FormioModule from '../../../FormioModule'; // Adjusted import to match the context

Formio.use(FormioModule);

const table = {
  label: 'Table',
  cellAlignment: 'left',
  key: 'table',
  type: 'tableLatest',
  input: false,
  tableView: false,
  rows: [
    [
      {
        components: [
          {
            label: 'Text Field',
            tableView: true,
            key: 'textField',
            type: 'textfieldLatest',
            input: true,
          },
        ],
      },
    ],
  ],
};

describe('CustomTable', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [table] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component with label', () => {
    render(<Form {...props} />);
    expect(screen.getByText('Text Field')).toBeInTheDocument();
  });
});
