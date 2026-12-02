import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { makeStyles, InputAdornment, TypographyProps } from '@material-ui/core';
import TextField, { TextFieldProps } from '@material-ui/core/TextField';
import clsx from 'clsx';
import { FormControlError } from '#web-components/types/formControls';
import FieldError from '#web-components/components/FieldError';
import DescriptionBox from '#web-components/components/DescriptionBox';
import InputMask from './InputMask';
import InputNumberFormat from './InputNumberFormat';
import { parseValueToNumber } from '../../Form/inputUtils';
import styles from './Input.styles';

const useStyles = makeStyles(styles, { name: 'Input' });

export type InputProps = Pick<TextFieldProps,
'label' |
'inputRef' |
'InputProps' |
'inputProps' |
'placeholder' |
'onFocus' |
'onKeyDown' |
'type' |
'fullWidth' |
'onClick' |
'disabled' |
'autoComplete' |
'defaultValue' |
'required' |
'size' |
'id'> & {
  name?: string;
  description?: string,
  descriptionIcon?: React.ReactNode,
  descriptionTextVariant?: Pick<TypographyProps>,
  error?: FormControlError;
  value?: string | number;
  onChange?: (value: string | number | null) => void;
  onBlur?: () => void;
  onChangeEvent?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isLabelShrink?: boolean,
  prefix?: React.ReactElement | string,
  suffix?: React.ReactElement | string,
  tabIndex?: string;
  inputMask?: string | RegExp | Array<RegExp | string>;
  inputMaskPlaceholderChar?: string;
  textCase?: 'uppercase' | 'lowercase' | 'mixed'
  className?: string;
  hideLabel?: boolean;
  textArea?: {
    rows?: number;
    autoExpand?: boolean;
    maxRows?: number;
  }
  requireDecimal?: boolean;
  decimalLimit?: number;
  delimiter?: boolean;
  withNumberFormat?: boolean | { enabled: boolean, parseToNumber?: boolean, leadingZeros?: boolean };
  forceShowPlaceholder?: boolean;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  id,
  type,
  name,
  description,
  descriptionIcon,
  descriptionTextVariant,
  label,
  inputRef,
  error,
  className,
  fullWidth,
  placeholder,
  isLabelShrink = true,
  InputProps: customProps,
  inputProps: customInputProps,
  value,
  defaultValue,
  prefix,
  suffix,
  disabled,
  tabIndex,
  autoComplete = 'off',
  textCase,
  inputMask,
  inputMaskPlaceholderChar,
  onChange,
  onBlur,
  onChangeEvent,
  onClick,
  hideLabel,
  textArea,
  onFocus,
  onKeyDown,
  requireDecimal,
  decimalLimit,
  delimiter,
  withNumberFormat,
  required,
  forceShowPlaceholder,
  size,
}, ref) => {
  const classes = useStyles();
  const textFieldRef = useRef<HTMLInputElement | null>(null);
  // If a ref is provided, assign it to the textFieldRef
  useImperativeHandle(ref, () => textFieldRef.current as HTMLInputElement);

  const handleResize = useCallback((e: { target: HTMLTextAreaElement }) => {
    if (!textArea?.autoExpand) {
      return undefined;
    }

    const elTarget = e.target;
    const currentHeight = elTarget.offsetHeight;
    elTarget.style.height = 'auto';

    const lineHeight = parseFloat(window.getComputedStyle(elTarget).lineHeight) || 24;
    const maxHeight = textArea.maxRows ? lineHeight * textArea.maxRows : Infinity;
    const capped = elTarget.scrollHeight > maxHeight;

    elTarget.style.height = `${capped ? currentHeight : elTarget.scrollHeight}px`;
    elTarget.style.overflowY = capped ? 'auto' : 'hidden';
    elTarget.style.resize = capped ? 'vertical' : '';

    return undefined;
  }, [textArea?.autoExpand, textArea?.maxRows]);

  useEffect(() => {
    const textField = textFieldRef.current;
    textField?.addEventListener('input', handleResize as unknown as EventListener);

    return () => {
      textField?.removeEventListener('input', handleResize as unknown as EventListener);
    };
  }, [handleResize, textArea?.autoExpand]);
  useLayoutEffect(() => {
    if (textFieldRef.current) {
      const currentTextarea = textFieldRef.current.querySelector('textarea');
      if (currentTextarea) {
        handleResize({ target: currentTextarea });
      }
    }
  }, [handleResize, value]);

  const handleOnChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const parseToNumber = withNumberFormat && (withNumberFormat === true || withNumberFormat?.parseToNumber);
    const targetValue = parseToNumber ? parseValueToNumber(e.target.value) : e.target.value;
    if (onChange) { onChange(targetValue); }
    if (onChangeEvent) { onChangeEvent(e); }
  }, [onChange, onChangeEvent, withNumberFormat]);

  return (
    <>
      <TextField
        id={id}
        name={name}
        size={size}
        required={required}
        inputRef={inputRef}
        ref={textFieldRef}
        value={value}
        defaultValue={defaultValue}
        onChange={handleOnChange}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        onClick={onClick}
        onFocus={onFocus}
        className={clsx(classes.root, className, {
          [classes.textUppercase]: textCase === 'uppercase',
          [classes.textLowercase]: textCase === 'lowercase',
        })}
        type={type}
        error={!!error}
        label={label}
        placeholder={placeholder}
        fullWidth={fullWidth}
        multiline={!!textArea}
        rows={textArea?.rows}
        inputProps={{
          ...(inputMask && { inputMask, forceShowPlaceholder }),
          ...(inputMaskPlaceholderChar && { inputMaskPlaceholderChar }),
          ...(requireDecimal && { requireDecimal }),
          ...(decimalLimit && { decimalLimit }),
          ...(delimiter && { delimiter }),
          tabIndex: tabIndex ? parseInt(tabIndex, 10) : undefined,
          className: clsx({
            [classes.autoExpandNone]: textArea?.autoExpand,
            [classes.autoExpandVertical]: !textArea?.autoExpand,
          }),
          ...customInputProps,
        }}
        disabled={disabled}
        autoComplete={autoComplete}
        // eslint-disable-next-line react/jsx-no-duplicate-props
        InputProps={{
          classes: {
            input: classes.input,
            underline: classes.underline,
            focused: classes.focused,
            error: classes.error,
            disabled: classes.disabled,
            root: clsx(classes.inputRoot, { [classes.small]: size === 'small' }),
          },
          startAdornment: prefix && (
            <InputAdornment
              className={classes.adornments}
              position="start"
            >
              {prefix}
            </InputAdornment>
          ),
          endAdornment: suffix && (
            <InputAdornment
              className={classes.endAdornments}
              position="end"
            >
              {suffix}
            </InputAdornment>
          ),
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ...(inputMask && { inputComponent: InputMask as any }),
          ...(withNumberFormat && (withNumberFormat === true || withNumberFormat.enabled)
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            && { inputComponent: InputNumberFormat as any }),
          ...customProps,
        }}
        InputLabelProps={{
          className: classes.label,
          classes: {
            error: classes.labelState,
            focused: classes.labelState,
            root: clsx({
              [classes.displayNone]: hideLabel,
            }),
            asterisk: classes.asterisk,
          },
          ...isLabelShrink && { shrink: isLabelShrink },
        }}
      />
      {description && (
      <DescriptionBox
        icon={descriptionIcon}
        description={description}
        variant={descriptionTextVariant}
      />
      )}

      {error && (
        <FieldError error={error} />
      )}
    </>
  );
});

Input.displayName = 'Input';

export default Input;
