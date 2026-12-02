import React, { Component } from 'react';
import clsx from 'clsx';
import { WithStyles } from '@material-ui/core/styles';
import MuiAutocomplete, {
  type AutocompleteRenderInputParams,
  type AutocompleteRenderOptionState,
} from '@material-ui/lab/Autocomplete';
import omit from 'lodash/omit';
import isEqual from 'lodash/isEqual';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import CloseIcon from '@material-ui/icons/Close';
import Chip from '#web-components/components/Chip';
import IconButton from '#web-components/components/IconButton';
import MenuItem from '#web-components/components/MenuList/components/MenuItem';
import Input from '#web-components/components/FormControls/Input';
import { FormControlError } from '#web-components/types/formControls';
import BottomSheet from '#web-components/components/BottomSheet';
import { type WithMediaQueryProps } from '#web-components/hoc/withMediaQuery';
import styles from './Autocomplete.styles';

interface BottomSheetListboxProps extends React.HTMLAttributes<HTMLDivElement> {
  onDismiss?: () => void;
}

const BottomSheetListbox = React.forwardRef<HTMLDivElement, BottomSheetListboxProps>(
  ({
    children, onDismiss,
  }, ref) => {
    return (
      <BottomSheet
        open
        onToggleDrawer={(value) => { if (!value) onDismiss?.(); }}
        ref={ref}
      >
        {children}
      </BottomSheet>
    );
  },

);

BottomSheetListbox.displayName = 'BottomSheetListbox';

export interface ItemProps {
  value: string,
  label: string,
  originalValue?: unknown,
}

export type AutocompleteValue = ItemProps | ItemProps[] | null;

export interface AutocompleteProps {
  name?: string,
  id?: string,
  value?: AutocompleteValue;
  label?: string;
  onChange?: (value: AutocompleteValue) => void;
  options: ItemProps[];
  error?: FormControlError;
  placeholder?: string;
  multiple?: boolean;
  fullWidth?: boolean;
  noOptionsText?: string;
  disabled?: boolean;
  onInputChange?: (value: string | number, reason: string) => void;
  onInputFocus?: () => void;
  onInputBlur?: () => void;
  hiddenLabel?: boolean;
  tabIndex?: number;
  description?: string;
  size?: 'small' | 'medium';
  disablePortal?: boolean;
  onOpen?: (event: React.ChangeEvent<unknown>) => void;
  onClose?: (event: React.ChangeEvent<unknown>) => void;
  className?: string,
  optionClassName?: string,
  inputValue?: string,
  renderInput?: (params: AutocompleteRenderInputParams) => React.ReactNode,
  renderOption?: (option: ItemProps | ItemProps[], state: AutocompleteRenderOptionState) => React.ReactNode,
  open?: boolean;
  bottomSheetOnMobile?: boolean;
  disableClearable?: boolean;
  getOptionDisabled?: (option: ItemProps) => boolean;
}

interface State {
  isInternalOpen: boolean;
}

export interface Props extends WithStyles<typeof styles>, AutocompleteProps, WithMediaQueryProps {}

export default class Autocomplete extends Component<Props, State> {
  state: State = {
    isInternalOpen: false,
  };

  private get isBottomSheetNeeded() {
    const { bottomSheetOnMobile, isLessThanTabletS } = this.props;
    return bottomSheetOnMobile && isLessThanTabletS;
  }

  handleChange = (
    _event: React.ChangeEvent<Record<string, unknown>>,
    value: AutocompleteValue,
  ) => {
    this.props.onChange?.(value);
  };

  handleOpen = (event: React.ChangeEvent<unknown>) => {
    if (this.props.open === undefined) {
      this.setState({ isInternalOpen: true });
    }
    this.props.onOpen?.(event);
  };

  handleClose = (
    event: React.ChangeEvent<unknown>,
    reason?: string,
  ) => {
    const { isBottomSheetNeeded } = this;

    // In bottom sheet mode, ignore blur-based closing since BottomSheet portal
    // renders outside MUI Autocomplete's Popper DOM, triggering false blur
    if (isBottomSheetNeeded && reason === 'blur') {
      return;
    }

    if (this.props.open === undefined) {
      this.setState({ isInternalOpen: false });
    }
    this.props.onClose?.(event);
  };

  render() {
    const {
      id,
      name,
      value,
      label,
      disabled,
      placeholder,
      options,
      multiple,
      fullWidth,
      noOptionsText,
      classes,
      hiddenLabel,
      onInputChange,
      onInputFocus,
      onInputBlur,
      tabIndex,
      error,
      description,
      size,
      disablePortal,
      onClose,
      className,
      optionClassName,
      inputValue,
      renderInput,
      renderOption,
      onChange,
      open,
      disableClearable,
      getOptionDisabled,
    } = this.props;
    const { isBottomSheetNeeded } = this;

    const { isInternalOpen } = this.state;
    // Bottom sheet mode requires special handling of the `open` prop to avoid MUI Autocomplete's issues with closing
    // If parent passes `open`, use it. Otherwise use internal state.
    const resolvedOpen = open ?? isInternalOpen;

    return (
      <MuiAutocomplete
        disablePortal={disablePortal || isBottomSheetNeeded}
        open={resolvedOpen}
        id={id}
        className={className}
        classes={{
          listbox: classes.listbox,
          popupIndicator: classes.popupIndicator,
          popupIndicatorOpen: classes.popupIndicatorOpen,
          endAdornment: classes.endAdornment,
          clearIndicator: classes.clearIndicator,
          popper: classes.popper,
          paper: classes.paper,
          inputRoot: clsx(classes.inputRoot, { [classes.small]: size === 'small' }),
          input: classes.input,
          option: optionClassName,
        }}
        onOpen={this.handleOpen}
        onClose={this.handleClose as unknown as typeof onClose}
        fullWidth={fullWidth}
        multiple={multiple}
        disabled={disabled}
        disableClearable={disableClearable}
        getOptionDisabled={getOptionDisabled}
        options={options}
        getOptionLabel={(option) => option.label || ''}
        value={value}
        inputValue={inputValue}
        renderTags={(values: ItemProps[], getTagProps) => values.map((option: ItemProps | null, index: number) => (
          <Chip
            {...getTagProps({ index })}
            key={option?.value}
            label={option?.label}
            size="small"
          />
        ))}
        popupIcon={<IconButton size={size || 'medium'}><KeyboardArrowDownIcon /></IconButton>}
        closeIcon={<IconButton size={size || 'medium'}><CloseIcon /></IconButton>}
        onInputChange={onInputChange ? (_, newInputValue, reason) => {
          onInputChange?.(newInputValue, reason);
        } : undefined}
        renderInput={renderInput ?? ((params) => (
          <Input
            {...params}
            id={id}
            name={name ? `${name}-input` : undefined}
            label={label}
            placeholder={placeholder}
            InputProps={params.InputProps}
              // eslint-disable-next-line react/jsx-no-duplicate-props
            inputProps={{ ...params.inputProps, tabIndex }}
            hideLabel={hiddenLabel}
            isLabelShrink={!!placeholder}
            disabled={disabled}
            error={error}
            onFocus={onInputFocus}
            onBlur={onInputBlur}
            description={description}
            size={size}
            className={classes.selectInput}
          />
        ))}
        renderOption={renderOption ?? ((option, state) => (
          <MenuItem size={size} component="div" selected={state.selected}>
            {(option as ItemProps).label}
          </MenuItem>
        ))}
        ListboxComponent={isBottomSheetNeeded
          ? BottomSheetListbox as React.ComponentType<React.HTMLAttributes<HTMLElement>>
          : undefined}
        ListboxProps={isBottomSheetNeeded
          ? ({
            onDismiss: () => this.handleClose({} as React.ChangeEvent<unknown>, 'dismiss'),
          } as unknown as React.HTMLAttributes<HTMLElement>)
          : undefined}
        noOptionsText={noOptionsText}
        onChange={onChange ? this.handleChange : undefined}
        filterOptions={onInputChange ? () => options : undefined}
        getOptionSelected={(option, currentValue) => isEqual(
          omit(option, ['originalValue']),
          omit(currentValue, ['originalValue']),
        )}
      />
    );
  }
}
