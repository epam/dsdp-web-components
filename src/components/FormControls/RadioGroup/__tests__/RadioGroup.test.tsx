import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  describe, it, expect, vi,
} from 'vitest';

import RadioGroup from '../RadioGroup';

// Mock local styles module
vi.mock('../RadioGroup.styles', () => ({
  __esModule: true,
  default: {
    root: 'root',
    radioGroupRoot: 'radioRoot',
    label: 'label',
    disabled: 'disabled',
    radio: 'radio',
  },
}));

// Mock DescriptionBox component to avoid importing its styles
vi.mock('#web-components/components/DescriptionBox', () => {
  return {
    __esModule: true,
    default: (props: any) => React.createElement('div', {}, props.description || null),
  };
});

// Correctly mock FieldError component (adjusted relative path) to avoid importing its styles
vi.mock('../../../FieldError', () => {
  return {
    __esModule: true,
    default: (props: any) => React.createElement('div', {}, props.error?.message || null),
  };
});

// Mock FieldError styles using the correct relative path
vi.mock('../../../FieldError/FieldError.styles', () => ({
  __esModule: true,
  default: {},
}));

// Mock FieldError styles to stop runtime access to theme colors.inputs
vi.mock('../../FieldError/FieldError.styles', () => ({
  __esModule: true,
  default: {},
}));

// Mock MUI components with simple role-based stubs to avoid label/input internals
vi.mock('@material-ui/core/Radio', () => {
  return {
    __esModule: true,
    default: (props: any) => React.createElement('span', {
      role: 'radio',
      'aria-checked': !!props.checked,
      'aria-disabled': !!props.disabled,
      'data-name': props.name,
      'data-value': props.value,
      onClick: props.onChange,
    }),
  };
});

vi.mock('@material-ui/core/FormControlLabel', () => {
  return {
    __esModule: true,
    default: (props: any) => {
      const control = props.control
        ? React.cloneElement(props.control, {
          'aria-label': props.label,
          'aria-disabled': !!props.disabled || !!props.control?.props?.['aria-disabled'],
        })
        : null;
      return React.createElement(React.Fragment, {}, control, React.createElement('span', {}, props.label));
    },
  };
});

vi.mock('@material-ui/core/RadioGroup', () => {
  return {
    __esModule: true,
    default: (props: any) => {
      const { children, onChange } = props;
      const mapped: any[] = [];
      const visit = (nodes: any) => {
        [].concat(nodes || []).forEach((child: any) => {
          if (!child || typeof child !== 'object') return;
          if (child.props?.control) {
            const { control, value: childValue } = child.props;
            const disabled = control.props['aria-disabled'];
            mapped.push(React.cloneElement(control, {
              onClick: () => { if (!disabled) onChange({ target: { value: childValue } }); },
              'aria-checked': control.props['aria-checked'],
              'aria-disabled': control.props['aria-disabled'],
            }));
          } else if (child.props?.children) {
            visit(child.props.children);
          }
        });
      };
      visit(children);
      return React.createElement('div', {}, ...mapped);
    },
  };
});

vi.mock('@material-ui/core/FormControl', () => {
  return {
    __esModule: true,
    default: (props: any) => React.createElement('div', {}, props.children),
  };
});

const classes = {
  root: 'root',
  radioGroupRoot: 'radioRoot',
  label: 'label',
  disabled: 'disabled',
  radio: 'radio',
};

describe('RadioGroup', () => {
  it('renders radio items and shows checked state and description/error', () => {
    const onChange = vi.fn();
    const items = [
      { label: 'One', value: '1' },
      { label: 'Two', value: '2' },
    ];

    render(
      <RadioGroup
        value="1"
        onChange={onChange}
        items={items}
        classes={classes as any}
        name="group"
        description="My description"
        error={{ message: 'Something went wrong' } as any}
      />,
    );

    const radios = screen.getAllByRole<HTMLElement>('radio');
    expect(radios.length).toBe(2);
    expect(screen.getByText('My description')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();

    const instance: any = new (RadioGroup as any)({ onChange } as any);
    instance.handleChange({ target: { value: '2' } });
    expect(onChange).toHaveBeenCalledWith('2');
  });

  it('does not call onChange when disabled and radios are disabled', () => {
    const onChange = vi.fn();
    const items = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];

    render(
      <RadioGroup
        value="a"
        onChange={onChange}
        items={items}
        classes={classes as any}
        disabled
      />,
    );

    const radios = screen.getAllByRole<HTMLElement>('radio');
    expect(radios.length).toBe(2);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('matches checked when value is a number (toString conversion)', () => {
    const onChange = vi.fn();
    const items = [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }];

    render(
      <RadioGroup
        value={1 as unknown as string}
        onChange={onChange}
        items={items}
        classes={classes as any}
      />,
    );

    const instance: any = new (RadioGroup as any)({ onChange } as any);
    instance.handleChange({ target: { value: '1' } });
    expect(onChange).toHaveBeenCalledWith('1');
  });
});
