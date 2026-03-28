import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const button = {
  type: 'button',
  label: 'Submit',
  key: 'submit',
  disableOnInvalid: true,
  input: true,
  tableView: false,
};

describe('CustomButton', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [button] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component with label', () => {
    render(<Form {...props} />);
    expect(screen.getByText('Submit')).toBeInTheDocument();
  });
});
