import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  describe, it, expect, vi,
} from 'vitest';

import RadioAdapter from '../RadioAdapter';

// Mock withFormioControl to return component as-is
vi.mock('#web-components/components/Form/components/WithFormioControl', () => ({
  __esModule: true,
  default: (c: any) => c,
}));

// Mock RadioGroup to expose received props via data-props attribute
vi.mock('#web-components/components/FormControls/RadioGroup', () => {
  return {
    __esModule: true,
    default: (props: any) => React.createElement('div', {
      'data-xpath': 'radio-adapter',
      'data-props': JSON.stringify({
        ...props,
        items: props.items,
        value: props.value,
        name: props.name,
        row: props.row,
        labelPlacement: props.labelPlacement,
        error: props.error,
        description: props.description,
        disabled: props.disabled,
      }),
    }),
  };
});

// Mock makeStyles to avoid material-ui runtime
vi.mock('@material-ui/core', () => ({
  __esModule: true,
  makeStyles: () => () => ({}),
}));

describe('RadioAdapter', () => {
  it('maps optionsLabelPosition "left" to "start", localizes items and description, and forwards props', () => {
    const onChange = vi.fn();
    const component = {
      values: [{ label: 'lbl.one', value: 'v1' }, { label: 'lbl.empty', value: 'v2' }],
      inline: false,
      optionsLabelPosition: 'left',
      description: 'desc.key',
    };
    const i18n = { t: (s: string) => `tx:${s}` };

    render(
      <RadioAdapter
        value="v1"
        name="myName"
        onChange={onChange}
        component={component as any}
        error={undefined}
        disabled={false}
        i18n={i18n as any}
      />,
    );

    const node = screen.getByTestId('radio-adapter');
    const props = JSON.parse(node.getAttribute('data-props') || '{}');

    expect(props.labelPlacement).toBe('start');
    expect(props.row).toBe(false);
    expect(props.value).toBe('v1');
    expect(props.name).toBe('myName');
    expect(props.items[0].label).toBe('tx:lbl.one');
    expect(props.items[1].label).toBe('tx:lbl.empty');
    expect(props.description).toBe('tx:desc.key');
    expect(props.disabled).toBe(false);
  });

  it('maps optionsLabelPosition "right" to "end" and respects inline=true', () => {
    const onChange = vi.fn();
    const component = {
      values: [{ label: 'a', value: '1' }],
      inline: true,
      optionsLabelPosition: 'right',
    };
    const i18n = { t: (s: string) => `t:${s}` };

    render(
      <RadioAdapter
        value="1"
        name="n"
        onChange={onChange}
        component={component as any}
        error={undefined}
        disabled
        i18n={i18n as any}
      />,
    );

    const node = screen.getByTestId('radio-adapter');
    const props = JSON.parse(node.getAttribute('data-props') || '{}');

    expect(props.labelPlacement).toBe('end');
    expect(props.row).toBe(true);
    expect(props.disabled).toBe(true);
    expect(props.items[0].label).toBe('t:a');
  });

  it('passes through undefined labelPosition when not provided', () => {
    const onChange = vi.fn();
    const component = {
      values: [{ label: 'X', value: 'x' }],
      inline: false,
    };
    const i18n = { t: (s: string) => s };

    render(
      <RadioAdapter
        value="x"
        name="n2"
        onChange={onChange}
        component={component as any}
        error={undefined}
        disabled={false}
        i18n={i18n as any}
      />,
    );

    const node = screen.getByTestId('radio-adapter');
    const props = JSON.parse(node.getAttribute('data-props') || '{}');

    expect(props.labelPlacement).toBeUndefined();
    expect(props.items[0].label).toBe('X');
  });
});
