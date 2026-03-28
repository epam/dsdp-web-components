import {
  vi, describe, it, expect,
  beforeEach,
} from 'vitest';
import React, { act } from 'react';
import { Formio } from '#web-components/components/Formio';
import FormioModule from '#web-components/components/Form/FormioModule';
import Form from '#web-components/components/Form/Form';
import { FormComponent } from '#web-components/components/Form/types';
import { of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import {
  fireEvent, render, screen, waitFor,
} from '#shared/utils/testUtils';
import selectsWithPrepopulatedValues from './fixtures/feature-auto-selectwithdsurl.json';

vi.mock('rxjs/ajax');

const ajaxMock = vi.mocked(ajax as any);

Formio.use(FormioModule);

const select = {
  label: 'Select',
  widget: 'choicesjs',
  tableView: true,
  data: {
    values: [
      {
        label: 'item1',
        value: 'item1',
      },
      {
        label: 'item2',
        value: 'item2',
      },
    ],
  },
  key: 'selectLatest',
  type: 'selectLatest',
  input: true,
};

describe('CustomAutocomplete', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset the mock implementation in beforeEach
    ajaxMock.mockReturnValue(of({
      response: [
        { document: 'doc1', name: 'Document 1', id: 'id-doc1' },
        { document: 'doc2', name: 'Document 2', id: 'id-doc2' },
      ],
    }));
  });
  const props = {
    onSubmit: vi.fn(),
    language: 'en',
    components: [select] as unknown as FormComponent[],
    i18n: {
      bundle: {},
      t: () => '',
      language: 'en',
    },
  };

  it('should render component input', async () => {
    render(<Form {...props} />);
    await waitFor(() => {
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });
  });
  // very flaky test case
  it.skip('should show prepopulated values', async () => {
    const data = {
      selectLatest1: {
        userId: 1,
        id: 3,
        title: 'select1 value',
      },
      selectLatest2: [
        {
          userId: 1,
          id: 1,
          title: 'select2 value',
        },
      ],
      selectLatest3: {},
      selectLatest4: 'custom default value',
      selectLatest5: {
        userId: 1,
        id: 3,
        title: 'select5 value',
      },
      selectLatest6: {},
      selectLatest7: {},
      selectLatest8: {
        label: 'Single possible item',
        value: 'singlePossibleItem',
      },
      customButton: true,
    };
    const { container } = render(
      <Form {...props} components={selectsWithPrepopulatedValues.components as any} submissionData={{ data }} />,
    );
    // unstable test case
    await waitFor(() => {
      const input1 = container.querySelector('input[name="data[selectLatest1]-input"]');
      expect(input1).toHaveValue('select1 value');
    });
    await waitFor(() => {
      const chip = screen.getByRole('button', { name: 'select2 value' });
      expect(chip).toBeInTheDocument();
    });
    await waitFor(() => {
      const select4 = container.querySelector('input[name="data[selectLatest4]-input"]');
      expect(select4).toHaveValue('custom default value');
    });
    await waitFor(() => {
      const select5 = container.querySelector('input[name="data[selectLatest5]-input"]');
      // calculated from select1
      expect(select5).toHaveValue('select1 value');
    });
    // unstable test case
    await waitFor(() => {
      const select8 = container.querySelector('input[name="data[selectLatest8]-input"]');
      expect(select8).toHaveValue('Single possible item');
    });
  });
  it('should send selected value on form submit', async () => {
    const components = [{
      redrawOn: '',
      allowMultipleMasks: false,
      data: {
        headers: [
          {
            value: '',
            key: '',
          },
        ],
        resource: '',
        values: [
          {
            label: '',
            value: '',
          },
        ],
        json: '',
        url: '/api/data-factory/find-all-documents',
      },
      conditional: {
        json: '',
        eq: '',
      },
      addons: [],
      prefix: '',
      tooltip: '',
      isEnableDataValuesValidation: false,
      selectValues: '',
      type: 'selectLatest',
      suffix: '',
      valueProperty: 'document',
      calculateValue: '',
      protected: false,
      dbIndex: false,
      disableLimit: false,
      limit: 100,
      customFilter: '',
      modalEdit: false,
      id: 'etlq1cb',
      persistent: true,
      customConditional: '',
      hideLabel: false,
      overlay: {
        top: '',
        left: '',
        width: '',
        style: '',
        height: '',
      },
      tabindex: '',
      clearOnHide: true,
      input: true,
      idPath: 'id',
      customDefaultValue: '',
      unique: false,
      showCharCount: false,
      errorLabel: '',
      errors: '',
      template: '{{ item.name }}',
      refreshOn: '',
      widget: {},
      hidden: false,
      searchField: 'name',
      validateWhenHidden: false,
      description: '',
      indexeddb: {
        filter: {},
      },
      lazyLoad: false,
      customColumnWidth: false,
      refreshOnBlur: '',
      minSearch: 0,
      labelPosition: 'top',
      calculateServer: false,
      disabled: false,
      placeholder: '',
      sortAsNumber: false,
      key: 'document',
      dataSrc: 'url',
      validate: {
        strictDateValidation: false,
        select: false,
        custom: '',
        customPrivate: false,
        unique: false,
        multiple: false,
        customMessage: '',
        json: '',
        required: false,
      },
      clearOnRefresh: false,
      allowCalculateOverride: false,
      dataGridLabel: false,
      multiple: false,
      tableView: false,
      label: 'Choose document',
      autofocus: false,
      showWordCount: false,
      filter: '',
      validateOn: 'change',
      encrypted: false,
      withCredentials: false,
      customClass: '',
      attributes: {},
      logic: [],
      properties: {},
    },
    {
      redrawOn: '',
      allowMultipleMasks: false,
      conditional: {
        json: '',
        eq: '',
      },
      addons: [],
      prefix: '',
      tooltip: '',
      type: 'button',
      suffix: '',
      disableOnInvalid: true,
      calculateValue: '',
      protected: false,
      dbIndex: false,
      action: 'submit',
      modalEdit: false,
      block: false,
      id: 'enug6r',
      persistent: false,
      customConditional: '',
      hideLabel: false,
      showValidations: false,
      overlay: {
        top: '',
        left: '',
        width: '',
        style: '',
        height: '',
      },
      tabindex: '',
      clearOnHide: true,
      confirmationEnable: false,
      input: true,
      customDefaultValue: '',
      size: 'md',
      unique: false,
      showCharCount: false,
      errorLabel: '',
      rightIcon: '',
      refreshOn: '',
      widget: {
        type: 'input',
      },
      hidden: false,
      leftIcon: '',
      description: '',
      labelPosition: 'top',
      calculateServer: false,
      theme: 'primary',
      disabled: false,
      placeholder: '',
      key: 'submit',
      validate: {
        strictDateValidation: false,
        custom: '',
        customPrivate: false,
        unique: false,
        multiple: false,
        required: false,
      },
      dataGridLabel: true,
      allowCalculateOverride: false,
      multiple: false,
      tableView: false,
      label: 'SubmitBtnName',
      autofocus: false,
      showWordCount: false,
      validateOn: 'change',
      encrypted: false,
      customClass: '',
      attributes: {},
      properties: {},
    }];
    const submitSpy = vi.fn();
    render(<Form {...props} onSubmit={submitSpy} components={components as unknown as FormComponent[]} />);

    const inputR = await screen.findByRole('textbox', { name: 'Choose document' });

    act(() => {
      fireEvent.change(inputR, { target: { value: 'Document 1' } });
    });

    const option = screen.getByRole('option', { name: 'Document 1' });
    act(() => {
      fireEvent.click(option);
    });

    const submitBtn = screen.getByRole('button', { name: 'SubmitBtnName' });
    act(() => {
      fireEvent.click(submitBtn);
    });
    await waitFor(() => {
      expect(submitSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            document: expect.objectContaining({
              document: 'doc1',
              id: 'id-doc1',
              name: 'Document 1',
            }),
          }),
        }),
      );
    });
  }, 15000);
  it('should store search input value after options downloaded', async () => {
    const components = [{
      redrawOn: '',
      allowMultipleMasks: false,
      data: {
        headers: [
          {
            value: '',
            key: '',
          },
        ],
        resource: '',
        values: [
          {
            label: '',
            value: '',
          },
        ],
        json: '',
        url: '/api/data-factory/find-all-documents',
      },
      conditional: {
        json: '',
        eq: '',
      },
      addons: [],
      prefix: '',
      defaultValue: {},
      tooltip: '',
      isEnableDataValuesValidation: false,
      selectValues: '',
      type: 'selectLatest',
      suffix: '',
      valueProperty: 'document',
      calculateValue: '',
      protected: false,
      dbIndex: false,
      disableLimit: false,
      limit: 100,
      customFilter: '',
      modalEdit: false,
      id: 'etlq1cb',
      persistent: true,
      customConditional: '',
      hideLabel: false,
      overlay: {
        top: '',
        left: '',
        width: '',
        style: '',
        height: '',
      },
      tabindex: '',
      clearOnHide: true,
      input: true,
      idPath: 'id',
      customDefaultValue: '',
      unique: false,
      showCharCount: false,
      errorLabel: '',
      errors: '',
      template: '{{ item.name }}',
      refreshOn: '',
      widget: {},
      hidden: false,
      searchField: 'name',
      validateWhenHidden: false,
      description: '',
      indexeddb: {
        filter: {},
      },
      lazyLoad: false,
      customColumnWidth: false,
      refreshOnBlur: '',
      minSearch: 0,
      labelPosition: 'top',
      calculateServer: false,
      disabled: false,
      placeholder: '',
      sortAsNumber: false,
      key: 'document',
      dataSrc: 'url',
      validate: {
        strictDateValidation: false,
        select: false,
        custom: '',
        customPrivate: false,
        unique: false,
        multiple: false,
        customMessage: '',
        json: '',
        required: false,
      },
      clearOnRefresh: false,
      allowCalculateOverride: false,
      dataGridLabel: false,
      multiple: false,
      tableView: false,
      label: 'Choose document',
      autofocus: false,
      showWordCount: false,
      filter: '',
      validateOn: 'change',
      encrypted: false,
      withCredentials: false,
      customClass: '',
      attributes: {},
      logic: [],
      properties: {},
    }];

    render(<Form {...props} components={components as unknown as FormComponent[]} />);

    const inputR = await screen.findByRole('textbox', { name: 'Choose document' });

    act(() => {
      fireEvent.change(inputR, { target: { value: 'Document 1' } });
    });

    await waitFor(() => {
      expect(inputR).toHaveValue('Document 1');
    });
  });
  it(
    'should set input value to selected option label for select with server search and multiple === false',
    async () => {
      const components = [{
        redrawOn: '',
        allowMultipleMasks: false,
        data: {
          headers: [
            {
              value: '',
              key: '',
            },
          ],
          resource: '',
          values: [
            {
              label: '',
              value: '',
            },
          ],
          json: '',
          url: '/api/data-factory/find-all-documents',
        },
        conditional: {
          json: '',
          eq: '',
        },
        addons: [],
        prefix: '',
        defaultValue: {},
        tooltip: '',
        isEnableDataValuesValidation: false,
        selectValues: '',
        type: 'selectLatest',
        suffix: '',
        valueProperty: 'document',
        calculateValue: '',
        protected: false,
        dbIndex: false,
        disableLimit: false,
        limit: 100,
        customFilter: '',
        modalEdit: false,
        id: 'etlq1cb',
        persistent: true,
        customConditional: '',
        hideLabel: false,
        overlay: {
          top: '',
          left: '',
          width: '',
          style: '',
          height: '',
        },
        tabindex: '',
        clearOnHide: true,
        input: true,
        idPath: 'id',
        customDefaultValue: '',
        unique: false,
        showCharCount: false,
        errorLabel: '',
        errors: '',
        template: '{{ item.name }}',
        refreshOn: '',
        widget: {},
        hidden: false,
        searchField: 'name',
        validateWhenHidden: false,
        description: '',
        indexeddb: {
          filter: {},
        },
        lazyLoad: false,
        customColumnWidth: false,
        refreshOnBlur: '',
        minSearch: 0,
        labelPosition: 'top',
        calculateServer: true,
        disabled: false,
        placeholder: '',
        sortAsNumber: false,
        key: 'document',
        dataSrc: 'url',
        validate: {
          strictDateValidation: false,
          select: false,
          custom: '',
          customPrivate: false,
          unique: false,
          multiple: false,
          customMessage: '',
          json: '',
          required: false,
        },
        clearOnRefresh: false,
        allowCalculateOverride: false,
        dataGridLabel: false,
        multiple: false,
        tableView: false,
        label: 'Choose document',
        autofocus: false,
        showWordCount: false,
        filter: '',
        validateOn: 'change',
        encrypted: false,
        withCredentials: false,
        customClass: '',
        attributes: {},
        logic: [],
        properties: {},
      }];

      render(<Form {...props} components={components as unknown as FormComponent[]} />);

      const inputR = await screen.findByRole('textbox', { name: 'Choose document' });

      act(() => {
        fireEvent.change(inputR, { target: { value: 'Document 1' } });
      });

      const option = screen.getByRole('option', { name: 'Document 1' });
      act(() => {
        fireEvent.click(option);
      });

      await waitFor(() => {
        expect(inputR).toHaveValue('Document 1');
      });
    },
  );
  it('should clear input value after option selected for select with server search and multiple === true', async () => {
    const components = [{
      redrawOn: '',
      allowMultipleMasks: false,
      data: {
        headers: [
          {
            value: '',
            key: '',
          },
        ],
        resource: '',
        values: [
          {
            label: '',
            value: '',
          },
        ],
        json: '',
        url: '/api/data-factory/find-all-documents',
      },
      conditional: {
        json: '',
        eq: '',
      },
      addons: [],
      prefix: '',
      defaultValue: {},
      tooltip: '',
      isEnableDataValuesValidation: false,
      selectValues: '',
      type: 'selectLatest',
      suffix: '',
      valueProperty: 'document',
      calculateValue: '',
      protected: false,
      dbIndex: false,
      disableLimit: false,
      limit: 100,
      customFilter: '',
      modalEdit: false,
      id: 'etlq1cb',
      persistent: true,
      customConditional: '',
      hideLabel: false,
      overlay: {
        top: '',
        left: '',
        width: '',
        style: '',
        height: '',
      },
      tabindex: '',
      clearOnHide: true,
      input: true,
      idPath: 'id',
      customDefaultValue: '',
      unique: false,
      showCharCount: false,
      errorLabel: '',
      errors: '',
      template: '{{ item.name }}',
      refreshOn: '',
      widget: {},
      hidden: false,
      searchField: 'name',
      validateWhenHidden: false,
      description: '',
      indexeddb: {
        filter: {},
      },
      lazyLoad: false,
      customColumnWidth: false,
      refreshOnBlur: '',
      minSearch: 0,
      labelPosition: 'top',
      calculateServer: true,
      disabled: false,
      placeholder: '',
      sortAsNumber: false,
      key: 'document',
      dataSrc: 'url',
      validate: {
        strictDateValidation: false,
        select: false,
        custom: '',
        customPrivate: false,
        unique: false,
        multiple: false,
        customMessage: '',
        json: '',
        required: false,
      },
      clearOnRefresh: false,
      allowCalculateOverride: false,
      dataGridLabel: false,
      multiple: true,
      tableView: false,
      label: 'Choose document',
      autofocus: false,
      showWordCount: false,
      filter: '',
      validateOn: 'change',
      encrypted: false,
      withCredentials: false,
      customClass: '',
      attributes: {},
      logic: [],
      properties: {},
    }];

    render(<Form {...props} components={components as unknown as FormComponent[]} />);

    const inputR = await screen.findByRole('textbox', { name: 'Choose document' });

    act(() => {
      fireEvent.change(inputR, { target: { value: 'Document 1' } });
    });

    const option = screen.getByRole('option', { name: 'Document 1' });
    act(() => {
      fireEvent.click(option);
    });

    await waitFor(() => {
      expect(inputR).toHaveValue('');
    });
  });
  it('it should call server search with empty string after selecting option', async () => {
    // Now you can directly use ajaxMock since it's defined at the top level
    const components = [{
      redrawOn: '',
      allowMultipleMasks: false,
      data: {
        headers: [
          {
            value: '',
            key: '',
          },
        ],
        resource: '',
        values: [
          {
            label: '',
            value: '',
          },
        ],
        json: '',
        url: '/api/data-factory/find-all-documents',
      },
      conditional: {
        json: '',
        eq: '',
      },
      addons: [],
      prefix: '',
      defaultValue: {},
      tooltip: '',
      isEnableDataValuesValidation: false,
      selectValues: '',
      type: 'selectLatest',
      suffix: '',
      valueProperty: 'document',
      calculateValue: '',
      protected: false,
      dbIndex: false,
      disableLimit: false,
      limit: 100,
      customFilter: '',
      modalEdit: false,
      id: 'etlq1cb',
      persistent: true,
      customConditional: '',
      hideLabel: false,
      overlay: {
        top: '',
        left: '',
        width: '',
        style: '',
        height: '',
      },
      tabindex: '',
      clearOnHide: true,
      input: true,
      idPath: 'id',
      customDefaultValue: '',
      unique: false,
      showCharCount: false,
      errorLabel: '',
      errors: '',
      template: '{{ item.name }}',
      refreshOn: '',
      widget: {},
      hidden: false,
      searchField: 'name',
      validateWhenHidden: false,
      description: '',
      indexeddb: {
        filter: {},
      },
      lazyLoad: true,
      customColumnWidth: false,
      refreshOnBlur: '',
      minSearch: 0,
      labelPosition: 'top',
      calculateServer: true,
      disabled: false,
      placeholder: '',
      sortAsNumber: false,
      key: 'document',
      dataSrc: 'url',
      validate: {
        strictDateValidation: false,
        select: false,
        custom: '',
        customPrivate: false,
        unique: false,
        multiple: false,
        customMessage: '',
        json: '',
        required: false,
      },
      clearOnRefresh: false,
      allowCalculateOverride: false,
      dataGridLabel: false,
      multiple: false,
      tableView: false,
      label: 'Choose document',
      autofocus: false,
      showWordCount: false,
      filter: '',
      validateOn: 'change',
      encrypted: false,
      withCredentials: false,
      customClass: '',
      attributes: {},
      logic: [],
      properties: {},
    }];

    render(<Form {...props} components={components as unknown as FormComponent[]} />);

    const inputR = await screen.findByRole('textbox', { name: 'Choose document' });

    act(() => {
      fireEvent.change(inputR, { target: { value: 'Document 1' } });
    });

    const option = screen.getByRole('option', { name: 'Document 1' });
    act(() => {
      fireEvent.click(option);
    });

    await waitFor(() => {
      expect(ajaxMock).toHaveBeenCalled();
    });
  });
  it.skip('should clear value of select that depends on other component, when clearOnRefresh is true', async () => {
    const components = [
      {
        label: 'Text Field',
        applyMaskOn: 'change',
        autocomplete: 'off',
        mask: false,
        phoneInput: false,
        truncateMultipleSpaces: false,
        isEnableDataValuesValidation: false,
        trimSpaces: false,
        validateWhenHidden: false,
        key: 'textfieldLatest',
        tableView: true,
        customColumnWidth: false,
        sortAsNumber: false,
        type: 'textfieldLatest',
        input: true,
        inputType: 'text',
        inputFormat: 'plain',
        spellcheck: true,
        id: 'erm4sz',
      },
      {
        label: 'Select #2',
        description: 'Select with data source URL setup',
        dataSrc: 'url',
        data: {
          values: [
            {
              label: '',
              value: '',
            },
          ],
          resource: '',
          url: 'https://jsonplaceholder.typicode.com/albums',
          json: '',
          headers: [
            {
              key: '',
              value: '',
            },
          ],
          custom: '',
        },
        valueProperty: 'id',
        template: '<span>{{ item.name }}</span>',
        refreshOn: [
          'textfieldLatest',
        ],
        clearOnRefresh: true,
        clearOnHide: false,
        isEnableDataValuesValidation: false,
        validate: {
          required: true,
          customMessage: 'Select #2 option is required',
          select: false,
        },
        validateWhenHidden: false,
        key: 'selectLatest2',
        tableView: false,
        customColumnWidth: false,
        sortAsNumber: false,
        type: 'selectLatest',
        indexeddb: {
          filter: {},
        },
        lazyLoad: false,
        withCredentials: false,
        disableLimit: false,
        searchField: 'title',
        searchDebounce: 0.3,
        minSearch: 0,
        filter: 'userId=1',
        limit: 100,
        input: true,
        idPath: 'id',
        id: 'emny3na',
      },
    ];
    render(<Form {...props} components={components as unknown as FormComponent[]} />);
    const autocompleteInput = await screen.findByRole('textbox', { name: 'Select #2' });
    act(() => {
      fireEvent.change(autocompleteInput, { target: { value: 'Document 1' } });
    });
    const option = await screen.findByRole('option', { name: 'Document 1' });
    act(() => {
      fireEvent.click(option);
    });
    await waitFor(() => {
      expect(autocompleteInput).toHaveValue('Document 1');
    });
    const textField = screen.getByRole('textbox', { name: 'Text Field' });
    act(() => {
      fireEvent.change(textField, { target: { value: 'test' } });
    });
    // after changing value of text field select should be cleared automatically because of clearOnRefresh is true
    const updatedAutocompleteInput = screen.getByRole('textbox', { name: 'Select #2' });
    expect(updatedAutocompleteInput).toHaveValue('');
  });
  it('should filter options on client side when dataSrc === values', async () => {
    const components = [{
      label: 'Select #1',
      dataSrc: 'values',
      data: {
        values: [
          {
            label: 'value1',
            value: 'value1',
          },
          {
            label: 'value2',
            value: 'value2',
          },
        ],
        resource: '',
        json: '',
        url: '',
        custom: '',
      },
      idPath: 'id',
      template: '<span>{{ item.label }}</span>',
      clearOnRefresh: false,
      validate: {
        onlyAvailableItems: false,
      },
      key: 'selectLatest1',
      type: 'selectLatest',
      indexeddb: {
        filter: {},
      },
      minSearch: 0,
      limit: 100,
      input: true,
      tableView: false,
      id: 'e5b8aiz',
    }];

    render(<Form {...props} components={components as unknown as FormComponent[]} />);
    const autocompleteInput = await screen.findByRole('textbox', { name: 'Select #1' });
    act(() => {
      fireEvent.focus(autocompleteInput);
    });
    act(() => {
      fireEvent.change(autocompleteInput, { target: { value: 'value1' } });
    });
    const option1 = screen.getByRole('option', { name: 'value1' });
    await waitFor(() => {
      expect(option1).toBeInTheDocument();
    }, { timeout: 3000 });
    // should not find option2
    const option2 = screen.queryByRole('option', { name: 'value2' });
    expect(option2).toBeNull();
  }, 15000);
  it.skip('should filter options on client side when dataSrc === custom', async () => {
    const components = [{
      label: 'Select #1',
      dataSrc: 'custom',
      data: {
        values: [],
        resource: '',
        json: '',
        url: '',
        custom: 'values = [{"label": "value1","value": "value1"}, {"label": "value2","value": "value2"}]',
      },
      idPath: 'id',
      template: '<span>{{ item.label }}</span>',
      clearOnRefresh: false,
      validate: {
        onlyAvailableItems: false,
      },
      key: 'selectLatest1',
      type: 'selectLatest',
      indexeddb: {
        filter: {},
      },
      minSearch: 0,
      limit: 100,
      input: true,
      tableView: false,
      id: 'e5b8aiz',
    }];
    render(<Form {...props} components={components as unknown as FormComponent[]} />);
    const autocompleteInput = await screen.findByRole('textbox', { name: 'Select #1' });
    act(() => {
      fireEvent.change(autocompleteInput, { target: { value: 'value2' } });
    });
    const option2 = screen.getByRole('option', { name: 'value2' });
    waitFor(() => {
      expect(option2).toBeInTheDocument();
    });
    // should not find option1
    const option1 = screen.queryByRole('option', { name: 'value1' });
    expect(option1).toBeNull();
  });
  // skipped because running to long on CI and failed by timeout
  it.skip(
    'should show full options list, with correct list of options when dataSrc === custom and defaultValue is set',
    async () => {
      const components = [
        {
          label: 'Select Multi Custom',
          multiple: true,
          dataSrc: 'custom',
          defaultValue: [
            'foo',
          ],
          data: {
            values: [
              {
                label: '',
                value: '',
              },
            ],
            resource: '',
            url: '',
            json: '',
            custom: "values = ['foo', 'bar', 'baz']",
          },
          template: '{{ item.label }}',
          clearOnRefresh: false,
          isEnableDataValuesValidation: false,
          validateWhenHidden: false,
          key: 'selectLatest',
          tableView: false,
          customColumnWidth: false,
          sortAsNumber: false,
          type: 'selectLatest',
          indexeddb: {
            filter: {},
          },
          minSearch: 0,
          limit: 100,
          input: true,
          idPath: 'id',
          id: 'eejmoj',
        },
      ];
      render(<Form {...props} components={components as unknown as FormComponent[]} />);
      const autocompleteInput = await screen.findByRole('textbox', { name: 'Select Multi Custom' });
      act(() => {
        fireEvent.focus(autocompleteInput);
      });
      // open options list
      act(() => {
        fireEvent.keyDown(autocompleteInput, { key: 'ArrowDown' });
      });

      const optionsList = screen.getAllByRole('option');
      const optionFoo = screen.getByRole('option', { name: 'foo' });
      const optionBar = screen.getByRole('option', { name: 'bar' });
      const optionBaz = screen.getByRole('option', { name: 'baz' });
      expect(optionsList).toHaveLength(3);
      expect(optionFoo).toBeInTheDocument();
      expect(optionBar).toBeInTheDocument();
      expect(optionBaz).toBeInTheDocument();
    },
  );
});
