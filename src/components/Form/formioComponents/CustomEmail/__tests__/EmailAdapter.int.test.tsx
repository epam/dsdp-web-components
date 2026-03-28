import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import EmailAdapter from '../EmailAdapter';

const store = vi.hoisted(() => ({
  inputProps: null as any,
  onChangeSpy: vi.fn(),
  onBlurSpy: vi.fn(),
}));

vi.mock('@material-ui/core', async () => {
  const actual = await vi.importActual<any>('@material-ui/core');
  return {
    ...actual,
    makeStyles:
      () => () => ({}),
  };
});

vi.mock('#web-components/components/Form/components/WithFormioControl', () => ({
  __esModule: true,
  default:
    (Comp: any) => function (props: any) {
      return <Comp {...props} />;
    },
}));

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: (props: any) => {
    store.inputProps = props;
    return (
      <input
        data-xpath="email-input"
        value={props.value}
        onChange={(e) => props.onChange?.((e as any).target?.value ?? '')}
        onBlur={() => props.onBlur?.()}
      />
    );
  },
}));

describe('EmailAdapter', () => {
  beforeEach(() => {
    store.inputProps = null;
    store.onChangeSpy = vi.fn();
    store.onBlurSpy = vi.fn();
  });

  it('passes basic props to Input and translates placeholder/description', () => {
    const i18n = { t: (s: string) => `t:${s}` };
    const component = {
      id: 'cmp-id',
      key: 'email',
      placeholder: 'pl.hint',
      description: 'desc.key',
      prefix: <i data-xpath="pfx" />,
      suffix: <i data-xpath="sfx" />,
      tabindex: '5',
      autocomplete: 'email',
    } as any;

    render(
      <EmailAdapter
        value="user@example.com"
        name="emailField"
        onChange={store.onChangeSpy}
        onBlur={store.onBlurSpy}
        component={component}
        error={{} as any}
        disabled
        i18n={i18n as any}
      />,
    );

    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    const p = store.inputProps!;
    expect(p.id).toBe('cmp-id-email');
    expect(p.value).toBe('user@example.com');
    expect(p.name).toBe('emailField');
    expect(p.disabled).toBe(true);
    expect(p.placeholder).toBe('t:pl.hint');
    expect(p.description).toBe('t:desc.key');
    expect(p.prefix).toBeTruthy();
    expect(p.suffix).toBeTruthy();
    expect(p.tabIndex).toBe('5');
    expect(p.autoComplete).toBe('email');

    screen.getByTestId('email-input').focus();
    store.onBlurSpy.mockClear();
    screen.getByTestId('email-input').blur();
    expect(store.onBlurSpy).toHaveBeenCalledTimes(1);

    store.onChangeSpy.mockClear();
    fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'changed@ex.com' } });
    expect(store.onChangeSpy).toHaveBeenCalled();
  });

  it('sets type to password when component.mask is true and keeps undefined otherwise', () => {
    const i18n = { t: (s: string) => s };
    render(
      <EmailAdapter
        value=""
        name="n1"
        onChange={() => {}}
        onBlur={() => {}}
        component={{ id: 'a', key: 'email', mask: true } as any}
        i18n={i18n as any}
      />,
    );
    expect(store.inputProps!.type).toBe('password');

    render(
      <EmailAdapter
        value=""
        name="n2"
        onChange={() => {}}
        onBlur={() => {}}
        component={{ id: 'b', key: 'email' } as any}
        i18n={i18n as any}
      />,
    );
    expect(store.inputProps!.type).toBeUndefined();
  });

  // Extra case: when value is undefined/null, it should pass empty string to Input
  it('normalizes falsy value to empty string', () => {
    const i18n = { t: (s: string) => s };
    render(
      <EmailAdapter
        value={undefined}
        name="n3"
        onChange={() => {}}
        onBlur={() => {}}
        component={{ id: 'cid', key: 'email' } as any}
        i18n={i18n as any}
      />,
    );
    expect(store.inputProps!.value).toBe('');
  });
});
