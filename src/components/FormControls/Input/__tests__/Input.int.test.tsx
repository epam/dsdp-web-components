import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '#shared/utils/testUtils';

import Input from '../Input';

import { parseValueToNumber } from '../../../Form/inputUtils';

vi.mock('@material-ui/core', async () => {
  const actual = await vi.importActual<any>('@material-ui/core');
  return {
    ...actual,
    makeStyles:
      () => () => ({
        root: 'root',
        textUppercase: 'textUppercase',
        textLowercase: 'textLowercase',
        inputRoot: 'inputRoot',
        small: 'small',
        input: 'input',
        underline: 'underline',
        focused: 'focused',
        error: 'error',
        disabled: 'disabled',
        adornments: 'adornments',
        endAdornments: 'endAdornments',
        label: 'label',
        labelState: 'labelState',
        displayNone: 'displayNone',
        asterisk: 'asterisk',
        autoExpandNone: 'autoExpandNone',
        autoExpandVertical: 'autoExpandVertical',
      }),
  };
});

const store = vi.hoisted(() => ({
  lastProps: {} as any,
}));

vi.mock('@material-ui/core/TextField', () => ({
  __esModule: true,
  default: React.forwardRef((props: any, ref: any) => {
    store.lastProps = props;
    return (
      <div
        ref={ref}
        data-xpath="tf"
        data-classname={props.className || ''}
        data-input-root={props.InputProps?.classes?.root || ''}
        data-start={String(!!props.InputProps?.startAdornment)}
        data-end={String(!!props.InputProps?.endAdornment)}
        data-input-component={
          props.InputProps?.inputComponent
            ? props.InputProps.inputComponent.displayName || props.InputProps.inputComponent.name || 'anon'
            : ''
        }
        data-inputprops-class={props.inputProps?.className || ''}
        data-shrink={String(!!props.InputLabelProps?.shrink)}
      >
        <textarea />
        <input data-xpath="native-input" onChange={props.onChange} />
      </div>
    );
  }),
}));

vi.mock('../InputMask', () => ({
  __esModule: true,
  default: Object.assign(() => {}, { displayName: 'InputMaskMock' }),
}));

vi.mock('../InputNumberFormat', () => ({
  __esModule: true,
  default: Object.assign(() => {}, { displayName: 'InputNumberFormatMock' }),
}));

vi.mock('#web-components/components/FieldError', () => ({
  __esModule: true,
  default: ({ error }: any) => <div data-xpath="field-error">{String(!!error)}</div>,
}));

vi.mock('#web-components/components/DescriptionBox', () => ({
  __esModule: true,
  default: ({ description }: any) => <div data-xpath="desc">{description}</div>,
}));

vi.mock('../../../Form/inputUtils', () => ({
  __esModule: true,
  parseValueToNumber: vi.fn(() => 123),
}));

describe('Input', () => {
  it('renders adornments, classes, and forwards InputProps and Label props', () => {
    render(
      <Input
        id="id1"
        name="nm"
        label="Label"
        placeholder="ph"
        prefix={<i data-xpath="pfx" />}
        suffix={<i data-xpath="sfx" />}
        size="small"
        className="extra"
      />,
    );

    const tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-classname', expect.stringContaining('extra'));
    expect(tf).toHaveAttribute('data-input-root', expect.stringContaining('inputRoot'));
    expect(tf).toHaveAttribute('data-input-root', expect.stringContaining('small'));
    expect(tf).toHaveAttribute('data-start', 'true');
    expect(tf).toHaveAttribute('data-end', 'true');
  });

  it('parses value to number when withNumberFormat=true and calls both onChange and onChangeEvent', async () => {
    const onChange = vi.fn();
    const onChangeEvent = vi.fn();

    render(
      <Input
        withNumberFormat
        onChange={onChange}
        onChangeEvent={onChangeEvent}
      />,
    );

    await userEvent.type(screen.getByTestId('native-input'), '42');
    expect(parseValueToNumber).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith(123);
    expect(onChangeEvent).toHaveBeenCalled();
  });

  it('sets inputComponent to InputMask when only inputMask provided', () => {
    render(<Input inputMask="##-##" />);
    const tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-input-component', 'InputMaskMock');
  });

  it('overrides inputComponent to InputNumberFormat when withNumberFormat enabled', () => {
    render(<Input inputMask="##-##" withNumberFormat={{ enabled: true }} />);
    const tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-input-component', 'InputNumberFormatMock');
  });

  it('applies text area autoExpand flags in inputProps and renders description and error', () => {
    const { rerender } = render(
      <Input textArea={{ rows: 3, autoExpand: true }} description="desc" error={{} as any} />,
    );
    let tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-inputprops-class', expect.stringContaining('autoExpandNone'));
    expect(screen.getByTestId('desc')).toHaveTextContent('desc');
    expect(screen.getByTestId('field-error')).toHaveTextContent('true');

    rerender(<Input textArea={{ rows: 2, autoExpand: false }} />);
    tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-inputprops-class', expect.stringContaining('autoExpandVertical'));
  });

  // Extra case: label shrink is true by default
  it('sets InputLabelProps.shrink by default', () => {
    render(<Input />);
    const tf = screen.getByTestId('tf');
    expect(tf).toHaveAttribute('data-shrink', 'true');
  });
});
