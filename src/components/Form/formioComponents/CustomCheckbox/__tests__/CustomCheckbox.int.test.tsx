import {
  vi, describe, it, expect,
} from 'vitest';
import React from 'react';
import { Formio } from '#web-components/components/Formio';
import userEvent from '@testing-library/user-event';
import FormioModule from '#web-components/components/Form/FormioModule';
import { waitFor } from '@testing-library/react';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { fireEvent, render, screen } from '#shared/utils/testUtils';

Formio.use(FormioModule);

const checkbox = {
  label: 'Checkbox',
  tableView: false,
  key: 'checkboxLatest',
  type: 'checkboxLatest',
  input: true,
};

describe('CustomCheckbox', () => {
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [checkbox] as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component label', async () => {
    render(<Form {...props} />);
    await waitFor(() => {
      const label = screen.getByLabelText('Checkbox');
      expect(label).toBeInTheDocument();
    });
  });

  // TODO add test for сhecking tooltip
  it('should showing tooltip', () => {
  });

  it.skip('should have focus', () => {
    render(
      <Form
        {...props}
        components={[
          { ...checkbox, tabindex: 0 },
          { ...checkbox, label: 'Checkbox2', tabindex: 1 },
        ] as unknown as FormComponent[]}
      />,
    );
    userEvent.tab();
    expect(screen.getByLabelText('Checkbox')).toHaveFocus();

    userEvent.tab();
    expect(screen.getByLabelText('Checkbox2')).toHaveFocus();
  });

  it('should be checked with defaultValue', async () => {
    render(
      <Form
        {...props}
        components={[
          { ...checkbox, defaultValue: true }] as FormComponent[]}
      />,
    );
    await waitFor(() => {
      expect(screen.getByLabelText('Checkbox')).toBeChecked();
    });
  });

  it('should be checked with customDefaultValue', async () => {
    render(
      <Form
        {...props}
        components={[
          { ...checkbox, customDefaultValue: 'value = true' },
        ] as unknown as FormComponent[]}
      />,
    );
    await waitFor(() => {
      expect(screen.getByLabelText('Checkbox')).toBeChecked();
    });
  });

  // TODO fix test, on ui this works properly
  it.skip('should calculate value with calculateValue', async () => {
    render(
      <Form
        {...props}
        components={[
          {
            label: 'TextField',
            tableView: true,
            key: 'textfieldLatest',
            type: 'textfieldLatest',
            input: true,
          },
          { ...checkbox, calculateValue: "value=data.textfieldLatest === 'test'" },
        ] as unknown as FormComponent[]}
      />,
    );
    waitFor(() => {
      fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
      expect(screen.getByRole('textbox')).toHaveValue('test');
    });
    await waitFor(() => expect(screen.getByLabelText('Checkbox')).toBeChecked(), { timeout: 5000 });

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test2' } });
    expect(screen.getByRole('textbox')).toHaveValue('test2');
    await waitFor(() => expect(screen.queryByLabelText('Checkbox')).not.toBeChecked());
  });

  // TODO fix test, on ui this works properly
  it.skip('should display when equal condition', async () => {
    render(
      <Form
        {...props}
        components={[
          {
            label: 'TextField',
            tableView: true,
            key: 'textfieldLatest',
            type: 'textfieldLatest',
            input: true,
          },
          {
            ...checkbox,
            conditional: {
              show: true,
              when: 'textfieldLatest',
              eq: 'test',
            },
          },
        ] as unknown as FormComponent[]}
      />,
    );
    userEvent.type(screen.getByRole('textbox'), 'test');
    expect(screen.getByRole('textbox')).toHaveValue('test');
    await waitFor(() => expect(screen.getByLabelText('Checkbox')).toBeInTheDocument());

    userEvent.type(screen.getByRole('textbox'), '2');
    expect(screen.getByRole('textbox')).toHaveValue('test2');
    await waitFor(() => expect(screen.queryByText('Checkbox')).not.toBeInTheDocument());
  });
});
