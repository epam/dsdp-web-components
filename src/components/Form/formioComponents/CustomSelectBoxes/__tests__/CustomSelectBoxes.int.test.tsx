import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const selectBoxes = {
  label: 'Select Boxes',
  optionsLabelPosition: 'right',
  tableView: false,
  values: [
    {
      label: 'item1',
      value: 'item1',
      shortcut: '',
    },
    {
      label: 'item2',
      value: 'item2',
      shortcut: '',
    },
  ],
  key: 'selectboxes',
  type: 'selectboxes',
  input: true,
  inputType: 'checkbox',
};

describe('CustomSelectBoxes', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [selectBoxes] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', () => {
    render(<Form {...props} />);
    const label = screen.getByText('Select Boxes');
    expect(label).toBeInTheDocument();
  });
});
