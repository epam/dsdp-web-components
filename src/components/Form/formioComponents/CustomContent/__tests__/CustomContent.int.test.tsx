import React from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { render, screen } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const content = {
  label: 'Content',
  refreshOnChange: false,
  key: 'contentLatest',
  type: 'contentLatest',
  input: false,
  tableView: false,
  hideContentLabel: false,
};

describe('CustomContent', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [content] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component with label', () => {
    render(<Form {...props} />);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('should render component without label', () => {
    render(<Form
      {...props}
      components={[
        {
          ...content,
          hideContentLabel: true,
        } as unknown as FormComponent,
      ]}
    />);
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });
});
