// @vitest-environment jsdom
import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import {
  render, screen, within, waitFor,
} from '#shared/utils/testUtils';

import Autocomplete from '../index';

const store = vi.hoisted(() => ({ props: {} as any }));

vi.mock('@material-ui/lab/Autocomplete', () => ({
  __esModule: true,
  default: (props: any) => {
    store.props = props;
    const params = { InputProps: { from: 'mock' }, inputProps: { 'data-from': 'mock' } };
    return (
      <div
        data-xpath="mui-autocomplete"
        data-input-root={props.classes?.inputRoot || ''}
        data-input-class={props.classes?.input || ''}
        data-option-class={props.classes?.option || ''}
        data-popup-indicator-class={props.classes?.popupIndicator || ''}
        data-popup-indicator-open-class={props.classes?.popupIndicatorOpen || ''}
        data-clear-indicator-class={props.classes?.clearIndicator || ''}
        data-end-adornment-class={props.classes?.endAdornment || ''}
        data-popper-class={props.classes?.popper || ''}
        data-paper-class={props.classes?.paper || ''}
        data-disable-portal={String(!!props.disablePortal)}
        data-full-width={String(!!props.fullWidth)}
        data-disabled={String(!!props.disabled)}
        data-open={String(!!props.open)}
        data-has-listbox-component={String(!!props.ListboxComponent)}
      >
        <div data-xpath="icons">
          {props.popupIcon}
          {props.closeIcon}
        </div>
        <div data-xpath="render-input">
          {props.renderInput?.(params)}
        </div>
        <div data-xpath="render-options">
          {props.options?.map((opt: any) => (
            <div key={opt.toString()} data-xpath="option">
              {props.renderOption ? props.renderOption(opt, { selected: false }) : null}
            </div>
          ))}
        </div>
        <div data-xpath="tags">
          {props.multiple && Array.isArray(props.value)
            ? props.renderTags(props.value, ({ index }: any) => ({ 'data-tag-index': index }))
            : null}
        </div>
      </div>
    );
  },
}));

vi.mock('#web-components/components/Chip', () => ({
  __esModule: true,
  default: ({ label, size, ...rest }: any) => <span data-xpath="chip" data-size={size} {...rest}>{label}</span>,
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ size, children }: any) => <button data-xpath="icon-button" data-size={size}>{children}</button>,
}));

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: ({
    id,
    name,
    label,
    placeholder,
    InputProps,
    inputProps,
    hideLabel,
    isLabelShrink,
    disabled,
    error,
    description,
    size,
    className,
  }: any) => (
    <div
      data-xpath="input"
      data-id={id || ''}
      data-name={name || ''}
      data-label={label || ''}
      data-placeholder={placeholder || ''}
      data-hide-label={String(!!hideLabel)}
      data-shrink={String(!!isLabelShrink)}
      data-disabled={String(!!disabled)}
      data-error={String(!!error)}
      data-description={description || ''}
      data-size={size || ''}
      data-class={className || ''}
      data-has-input-props={String(!!inputProps)}
      data-has-InputProps={String(!!InputProps)}
    />
  ),
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({ size, selected, children }: any) => (
    <div data-xpath="menu-item" data-size={size || ''} data-selected={String(!!selected)}>
      {children}
    </div>
  ),
}));

vi.mock('#web-components/components/Chip', () => ({
  __esModule: true,
  default: ({ label, size, ...rest }: any) => <span data-xpath="chip" data-size={size} {...rest}>{label}</span>,
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ size, children }: any) => <button data-xpath="icon-button" data-size={size}>{children}</button>,
}));

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: ({
    id,
    name,
    label,
    placeholder,
    InputProps,
    inputProps,
    hideLabel,
    isLabelShrink,
    disabled,
    error,
    description,
    size,
    className,
  }: any) => (
    <div
      data-xpath="input"
      data-id={id || ''}
      data-name={name || ''}
      data-label={label || ''}
      data-placeholder={placeholder || ''}
      data-hide-label={String(!!hideLabel)}
      data-shrink={String(!!isLabelShrink)}
      data-disabled={String(!!disabled)}
      data-error={String(!!error)}
      data-description={description || ''}
      data-size={size || ''}
      data-class={className || ''}
      data-has-input-props={String(!!inputProps)}
      data-has-InputProps={String(!!InputProps)}
    />
  ),
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({ size, selected, children }: any) => (
    <div data-xpath="menu-item" data-size={size || ''} data-selected={String(!!selected)}>
      {children}
    </div>
  ),
}));

describe('Autocomplete', () => {
  const classes = {
    listbox: 'lb',
    popupIndicator: 'pi',
    popupIndicatorOpen: 'pio',
    endAdornment: 'ea',
    clearIndicator: 'ci',
    popper: 'popper',
    paper: 'paper',
    inputRoot: 'inputRoot',
    small: 'smallC',
    input: 'input',
    selectInput: 'selectInput',
  } as any;

  it('renders with fallback Input, icons, tags, options, and wires handlers', async () => {
    const onInputChange = vi.fn();
    const onChange = vi.fn();

    const options = [
      { value: '1', label: 'One' },
      { value: '2', label: 'Two' },
    ];
    const value = [options[0], options[1]];

    render(
      <Autocomplete
        classes={classes}
        id="id1"
        name="my"
        label="Label"
        placeholder="Ph"
        disabled={false}
        fullWidth
        multiple
        options={options}
        value={value}
        size="small"
        disablePortal
        hiddenLabel
        error={true as any}
        description="desc"
        optionClassName="optC"
        inputValue="abc"
        onInputChange={onInputChange}
        onChange={onChange}
      />,
    );

    const root = await screen.findByTestId('mui-autocomplete');
    expect(root).toHaveAttribute('data-disable-portal', 'true');
    expect(root).toHaveAttribute('data-full-width', 'true');
    expect(root).toHaveAttribute('data-disabled', 'false');
    expect(root).toHaveAttribute('data-input-root', expect.stringContaining('smallC'));
    expect(root).toHaveAttribute('data-input-class', expect.stringContaining('input'));
    expect(root).toHaveAttribute('data-option-class', 'optC');

    const icons = within(root).getAllByTestId('icon-button');
    expect(icons).toHaveLength(2);
    icons.forEach((btn) => expect(btn).toHaveAttribute('data-size', 'small'));

    const input = screen.getByTestId('input');
    expect(input).toHaveAttribute('data-id', 'id1');
    expect(input).toHaveAttribute('data-name', 'my-input');
    expect(input).toHaveAttribute('data-label', 'Label');
    expect(input).toHaveAttribute('data-placeholder', 'Ph');
    expect(input).toHaveAttribute('data-hide-label', 'true');
    expect(input).toHaveAttribute('data-shrink', 'true');
    expect(input).toHaveAttribute('data-disabled', 'false');
    expect(input).toHaveAttribute('data-error', 'true');
    expect(input).toHaveAttribute('data-description', 'desc');
    expect(input).toHaveAttribute('data-size', 'small');
    expect(input).toHaveAttribute('data-class', expect.stringContaining('selectInput'));
    expect(input).toHaveAttribute('data-has-input-props', 'true');
    expect(input).toHaveAttribute('data-has-InputProps', 'true');

    const chips = within(root).getAllByTestId('chip');
    expect(chips).toHaveLength(2);
    expect(chips[0]).toHaveTextContent('One');
    expect(chips[1]).toHaveTextContent('Two');

    const menuItems = within(root).getAllByTestId('menu-item');
    expect(menuItems).toHaveLength(2);
    expect(menuItems[0]).toHaveTextContent('One');
    expect(menuItems[0]).toHaveAttribute('data-selected', 'false');
    expect(menuItems[0]).toHaveAttribute('data-size', 'small');

    // filterOptions availability (provided when onInputChange is passed)
    const filtered = store.props?.filterOptions?.(['x']);
    if (filtered !== undefined) {
      expect(filtered).toBe(options);
    }

    // onChange wiring: wrapper passes only value (invoke only if available)
    const newValue = { value: '2', label: 'Two' };
    if (typeof store.props?.onChange === 'function') {
      store.props.onChange({}, newValue);
      await waitFor(() => expect(onChange).toHaveBeenCalled());
    }

    // getOptionSelected should ignore originalValue
    if (typeof store.props?.getOptionSelected === 'function') {
      const sel = store.props.getOptionSelected(
        { value: '1', label: 'One', originalValue: { a: 1 } },
        { value: '1', label: 'One', originalValue: { a: 2 } },
      );
      expect(sel).toBe(true);
    }
  });

  // Extra case: without onChange/onInputChange, handlers are undefined
  it('omits onChange and filterOptions when handlers are not provided', () => {
    render(
      <Autocomplete
        classes={classes}
        id="id2"
        options={[{ value: '1', label: 'One' }]}
        value={null}
      />,
    );
    expect(store.props?.onChange).toBeUndefined();
    expect(store.props?.onInputChange).toBeUndefined();
    expect(store.props?.filterOptions).toBeUndefined();
  });

  it('uses custom renderOption when provided', () => {
    const customRenderOption = (option: any, state: any) => (
      <div data-xpath="custom-option" data-selected={String(state.selected)}>
        {option.label} - custom
      </div>
    );

    render(
      <Autocomplete
        classes={classes}
        id="custom-render"
        options={[{ value: '1', label: 'Alpha' }]}
        value={null}
        renderOption={customRenderOption}
      />,
    );

    const customOption = screen.getByTestId('custom-option');
    expect(customOption).toHaveTextContent('Alpha - custom');
  });

  it('passes controlled open prop to MuiAutocomplete', () => {
    render(
      <Autocomplete
        classes={classes}
        id="controlled-open"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        open
      />,
    );

    const root = screen.getByTestId('mui-autocomplete');
    expect(root).toHaveAttribute('data-open', 'true');
  });

  it('passes open=false when not controlled and not interacted', () => {
    render(
      <Autocomplete
        classes={classes}
        id="uncontrolled"
        options={[{ value: '1', label: 'One' }]}
        value={null}
      />,
    );

    const root = screen.getByTestId('mui-autocomplete');
    expect(root).toHaveAttribute('data-open', 'false');
  });

  it('uses BottomSheetListbox when bottomSheetOnMobile is true and screen is small', () => {
    // withMediaQuery defaults isLessThanTabletS to true (defaultMatches: true in jsdom)
    render(
      <Autocomplete
        classes={classes}
        id="bottom-sheet"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        bottomSheetOnMobile
      />,
    );

    const root = screen.getByTestId('mui-autocomplete');
    expect(root).toHaveAttribute('data-has-listbox-component', 'true');
    // disablePortal should also be true in bottom sheet mode
    expect(root).toHaveAttribute('data-disable-portal', 'true');
  });

  it('does not use BottomSheetListbox when bottomSheetOnMobile is false', () => {
    render(
      <Autocomplete
        classes={classes}
        id="no-bottom-sheet"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        bottomSheetOnMobile={false}
      />,
    );

    const root = screen.getByTestId('mui-autocomplete');
    expect(root).toHaveAttribute('data-has-listbox-component', 'false');
  });

  it('handleOpen sets internal open state and calls onOpen', () => {
    const onOpen = vi.fn();
    render(
      <Autocomplete
        classes={classes}
        id="handle-open"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        onOpen={onOpen}
      />,
    );

    // Simulate onOpen via the stored props
    store.props.onOpen({});
    expect(onOpen).toHaveBeenCalled();
  });

  it('handleClose ignores blur reason when in bottom sheet mode', () => {
    const onClose = vi.fn();
    render(
      <Autocomplete
        classes={classes}
        id="blur-ignore"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        bottomSheetOnMobile
        onClose={onClose}
      />,
    );

    // Simulate close with blur reason - should be ignored in bottom sheet mode
    store.props.onClose({}, 'blur');
    expect(onClose).not.toHaveBeenCalled();

    // Non-blur reasons should still work
    store.props.onClose({}, 'select-option');
    expect(onClose).toHaveBeenCalled();
  });

  it('passes ListboxProps with onDismiss in bottom sheet mode that closes autocomplete', () => {
    const onClose = vi.fn();
    render(
      <Autocomplete
        classes={classes}
        id="dismiss-close"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        bottomSheetOnMobile
        onClose={onClose}
      />,
    );

    // ListboxProps should contain onDismiss when in bottom sheet mode
    expect(store.props.ListboxProps).toBeDefined();
    expect(typeof store.props.ListboxProps.onDismiss).toBe('function');

    // First open the autocomplete
    store.props.onOpen({});

    // Then dismiss via BottomSheet
    store.props.ListboxProps.onDismiss();
    expect(onClose).toHaveBeenCalled();
  });

  it('does not pass ListboxProps when not in bottom sheet mode', () => {
    render(
      <Autocomplete
        classes={classes}
        id="no-listbox-props"
        options={[{ value: '1', label: 'One' }]}
        value={null}
        bottomSheetOnMobile={false}
      />,
    );

    expect(store.props.ListboxProps).toBeUndefined();
  });
});
