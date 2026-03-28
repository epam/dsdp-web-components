import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const editGrid = {
  label: 'Edit Grid',
  tableView: false,
  rowDrafts: false,
  key: 'editGridLatest',
  type: 'editGridLatest',
  displayAsTable: false,
  input: true,
  components: [
    {
      label: 'Text Field',
      tableView: true,
      key: 'textfieldLatest',
      type: 'textfieldLatest',
      input: true,
    },
  ],
};

describe('CustomEditGrid', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [editGrid] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', () => {
    render(<Form {...props} />);
    const label = screen.getByText('Edit Grid');
    expect(label).toBeInTheDocument();
  });
});
