import React from 'react';
import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import {
  render, screen, fireEvent,
} from '#shared/utils/testUtils';

import SearchInput from '../index';

vi.mock('react-i18next', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-i18next')>();
  return {
    ...actual,
    Trans: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  };
});

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      search: 'search',
      loadingIndicator: 'loadingIndicator',
      menuList: 'menuList',
      group: 'group',
      searchItem: 'searchItem',
    }),
  };
});

vi.mock('@phosphor-icons/react', () => ({
  CircleNotchIcon: ({ className, size }: any) => (
    <span data-xpath="loading" className={className} data-size={size} />
  ),
}));

vi.mock('#web-components/components/FormControls/Input', () => ({
  __esModule: true,
  default: React.forwardRef(({
    className, isLabelShrink, label, placeholder, name, onChange, size, value, InputProps,
  }: any, ref) => (
    <div data-xpath="input-wrap" className={className}>
      <input
        data-xpath="input"
        aria-label={label || name}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        ref={ref as any}
        data-size={size}
      />
      <div data-xpath="start">{InputProps?.startAdornment}</div>
      <div data-xpath="end">{InputProps?.endAdornment}</div>
      <span data-xpath="shrink">{String(!!isLabelShrink)}</span>
    </div>
  )),
}));

vi.mock('#web-components/components/Icons', () => ({
  __esModule: true,
  SearchIcon: () => <i data-xpath="search-icon" />,
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ onClick, children }: any) => (
    <button type="button" data-xpath="clear-btn" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('@material-ui/icons/Close', () => ({
  __esModule: true,
  default: () => <i data-xpath="close-icon" />,
}));

vi.mock('#web-components/components/Button', () => ({
  __esModule: true,
  default: ({ onClick, children, variant }: any) => (
    <button type="button" data-xpath="retry-btn" data-variant={variant} onClick={onClick}>
      {children}
    </button>
  ),
  ButtonVariants: { primary: 'primary', secondary: 'secondary' },
}));

const hoisted = vi.hoisted(() => ({
  popperProps: { current: undefined as any },
}));

vi.mock('../../Popper', () => ({
  __esModule: true,
  default: (props: any) => {
    hoisted.popperProps.current = props;
    return (
      <div
        data-xpath="popper"
        data-open={String(!!props.open)}
        data-placement={props.placement}
        data-fullwidth={String(!!props.fullWidth)}
        data-offsettop={String(props.offsetTop)}
        data-disableflip={String(!!props.disableFlip)}
        data-disableportal={String(!!props.disablePortal)}
      >
        {props.children}
      </div>
    );
  },
}));

vi.mock('../../MenuList', () => ({
  __esModule: true,
  default: ({ size, className, children }: any) => (
    <ul data-xpath="menulist" data-size={size} className={className}>
      {children}
    </ul>
  ),
}));

vi.mock('../../MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({ onClick, className, children }: any) => (
    <li>
      <button data-xpath="menuitem" className={className} onClick={onClick}>
        {children}
      </button>
    </li>
  ),
}));

vi.mock('../../Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typo" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('SearchInput', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    hoisted.popperProps.current = undefined;
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('debounces onSearch; shows search icon, clear button when text present, and loading indicator', () => {
    const onSearch = vi.fn();
    render(
      <SearchInput
        label="Search"
        placeholder="Type..."
        onSearch={onSearch}
        clearIcon
        isLoading
      />,
    );

    expect(screen.getByTestId('start')).toContainElement(screen.getByTestId('search-icon'));
    expect(screen.getByTestId('end')).toContainElement(screen.getByTestId('loading'));

    const input = screen.getByTestId<HTMLInputElement>('input');
    expect(input.value).toBe('');

    expect(screen.queryByTestId('clear-btn')).toBeNull();

    fireEvent.change(input, { target: { value: 'hello' } });
    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.getByTestId('clear-btn')).toBeInTheDocument();

    // advance debounce
    vi.advanceTimersByTime(500);
    expect(onSearch).toHaveBeenLastCalledWith('hello');

    // Click clear resets input and triggers debounce with empty string
    fireEvent.click(screen.getByTestId('clear-btn'));
    expect(screen.getByTestId<HTMLInputElement>('input').value).toBe('');
    vi.advanceTimersByTime(500);
    expect(onSearch).toHaveBeenLastCalledWith('');
  });

  it('hides search icon when disableSearchIcon is true and supports external className and value control', () => {
    const onSearch = vi.fn();
    const { rerender } = render(
      <SearchInput
        className="extra"
        placeholder="P"
        onSearch={onSearch}
        value="init"
        disableSearchIcon
      />,
    );

    const wrap = screen.getByTestId('input-wrap');
    expect(wrap.className).toContain('search');
    expect(wrap.className).toContain('extra');

    const input = screen.getByTestId<HTMLInputElement>('input');
    expect(input.value).toBe('init');
    // No search icon
    expect(screen.getByTestId('start').querySelector('[data-xpath="search-icon"]')).toBeNull();

    rerender(
      <SearchInput
        className="extra"
        placeholder="P"
        onSearch={onSearch}
        value="changed"
        disableSearchIcon
      />,
    );
    expect(screen.getByTestId<HTMLInputElement>('input').value).toBe('changed');
  });

  it('renders dropdown with grouped items and calls onSearchItemClick; supports onDropdownClose', async () => {
    const onSearch = vi.fn();
    const onClickItem = vi.fn();
    const onDropdownClose = vi.fn();
    const options = [
      { groupName: 'People', items: [{ label: 'Alice', value: '1' }, { label: 'Bob', value: '2' }] },
      { groupName: 'Places', items: [{ label: 'Kyiv', value: 'k' }] },
    ];

    render(
      <SearchInput
        placeholder="P"
        onSearch={onSearch}
        dropdown
        dropdownOptions={options}
        onSearchItemClick={onClickItem}
        onDropdownClose={onDropdownClose}
      />,
    );

    fireEvent.change(screen.getByTestId('input'), { target: { value: 'a' } });
    vi.advanceTimersByTime(500);

    const popper = screen.getByTestId('popper');
    expect(popper).toHaveAttribute('data-open', 'true');
    expect(popper).toHaveAttribute('data-placement', 'bottom-start');
    expect(popper).toHaveAttribute('data-fullwidth', 'true');

    const headers = screen.getAllByTestId('typo').filter((n) => n.getAttribute('data-variant') === 'textSmallCompact');
    expect(headers[0]).toHaveTextContent('People (2)');
    expect(headers[1]).toHaveTextContent('Places (1)');

    const items = screen.getAllByTestId('menuitem');
    fireEvent.click(items[0]);
    expect(onClickItem).toHaveBeenCalledWith('1', 'People', undefined);

    hoisted.popperProps.current.onClose?.();
    vi.runAllTimers();
    expect(onDropdownClose).toHaveBeenCalled();
  });

  it('uses custom popperAnchorEl when it is provided', () => {
    const popperAnchorEl = { current: document.createElement('div') };

    render(
      <SearchInput
        placeholder="P"
        onSearch={vi.fn()}
        dropdown
        dropdownOptions={[{ groupName: 'People', items: [{ label: 'Alice', value: '1' }] }]}
        popperAnchorEl={popperAnchorEl}
      />,
    );

    fireEvent.change(screen.getByTestId('input'), { target: { value: 'a' } });
    vi.advanceTimersByTime(500);

    expect(hoisted.popperProps.current.anchorEl).toBe(popperAnchorEl);
  });

  it('does not render dropdown when no options or empty search', () => {
    render(<SearchInput placeholder="P" onSearch={vi.fn()} dropdown dropdownOptions={[]} />);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');

    fireEvent.change(screen.getByTestId('input'), { target: { value: '' } });
    vi.advanceTimersByTime(500);
    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');
  });

  it('shows error state with icon, title, description and retry button when isError is true', () => {
    const onRetry = vi.fn();
    render(
      <SearchInput
        placeholder="P"
        onSearch={vi.fn()}
        dropdown
        dropdownOptions={[]}
        isError
        errorIcon={<span data-xpath="error-icon" />}
        errorTitle="Error Title"
        errorDescription="Error Description"
        errorRetryLabel="Try Again"
        onRetry={onRetry}
      />,
    );

    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'false');

    fireEvent.change(screen.getByTestId('input'), { target: { value: 'abc' } });
    vi.advanceTimersByTime(500);

    expect(screen.getByTestId('popper')).toHaveAttribute('data-open', 'true');
    expect(screen.getByTestId('error-icon')).toBeInTheDocument();
    expect(screen.getByText('Error Title')).toBeInTheDocument();
    expect(screen.getByText('Error Description')).toBeInTheDocument();

    const retryBtn = screen.getByTestId('retry-btn');
    expect(retryBtn).toHaveTextContent('Try Again');
    fireEvent.click(retryBtn);
    expect(onRetry).toHaveBeenCalled();
  });

  it('does not show retry button when onRetry is not provided', () => {
    render(
      <SearchInput
        placeholder="P"
        onSearch={vi.fn()}
        dropdown
        dropdownOptions={[]}
        isError
        errorTitle="Oops"
        errorDescription="Something went wrong"
      />,
    );

    fireEvent.change(screen.getByTestId('input'), { target: { value: 'abc' } });
    vi.advanceTimersByTime(500);

    expect(screen.getByText('Oops')).toBeInTheDocument();
    expect(screen.queryByTestId('retry-btn')).toBeNull();
  });
});
