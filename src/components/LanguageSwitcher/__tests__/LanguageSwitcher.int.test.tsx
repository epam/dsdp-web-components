import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import LanguageSwitcher from '../index';

let isDesktop = true;
vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    useMediaQuery: () => isDesktop,
    makeStyles: () => () => ({
      root: 'root',
      name: 'name',
      enabled: 'enabled',
      lang: 'lang',
      menuItem: 'menuItem',
    }),
    Box: ({ className, children }: any) => (
      <div data-xpath="box" className={className}>
        {children}
      </div>
    ),
  };
});

vi.mock('@material-ui/icons/Language', () => ({
  __esModule: true,
  default: () => <i data-xpath="language-icon" />,
}));

vi.mock('@material-ui/icons/Done', () => ({
  __esModule: true,
  default: () => <i data-xpath="done" />,
}));

vi.mock('iso-639-1', () => ({
  __esModule: true,
  default: {
    getNativeName: (code: string) => ({ en: 'English', uk: 'Українська', de: 'Deutsch' } as any)[code] || code,
  },
}));

const ddStore = vi.hoisted(() => ({ props: { current: undefined as any } }));
vi.mock('#web-components/components/DropdownMenu', () => ({
  __esModule: true,
  default: (props: any) => {
    ddStore.props.current = props;
    return (
      <div
        data-xpath="dropdown"
        data-hideicon={String(!!props.hideIcon)}
        data-has-activator={String(!!props.activatorComponent)}
        data-classes={props.classes}
        data-placement={props.placement}
      >
        <div data-xpath="trigger">{props.triggerElement}</div>
        <div data-xpath="menu">{props.children}</div>
      </div>
    );
  },
}));

vi.mock('#web-components/components/MenuList/components/MenuItem', () => ({
  __esModule: true,
  default: ({ onClick, children }: any) => (
    <button data-xpath="menuitem" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, children }: any) => (
    <span data-xpath="typography" data-variant={variant}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({ onClick, children }: any) => (
    <button data-xpath="icon-button" onClick={onClick}>
      {children}
    </button>
  ),
}));

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    isDesktop = true;
    vi.clearAllMocks();
    ddStore.props.current = undefined;
  });

  it('renders desktop variant with code text and shows menu items; calls onChange only for different language', () => {
    const onChange = vi.fn();
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={onChange} />);

    const dd = screen.getByTestId('dropdown');
    expect(dd).toHaveAttribute('data-hideicon', 'false');
    expect(dd).toHaveAttribute('data-has-activator', 'false');
    expect(dd).toHaveAttribute('data-placement', 'bottom-end');
    expect(dd.getAttribute('data-classes') || '').toContain('name');
    expect(dd.getAttribute('data-classes') || '').toContain('enabled');

    // Trigger shows language code on desktop
    expect(screen.getByTestId('trigger')).toHaveTextContent('EN');

    const items = screen.getAllByTestId('menuitem');
    expect(items.length).toBe(2);
    // Full label format: CODE - NativeName
    expect(items[0].textContent).toContain('EN - English');
    expect(items[1].textContent).toContain('UK - Українська');
    // Selected language shows Done icon
    expect(items[0].querySelector('[data-xpath="done"]')).not.toBeNull();

    // Clicking current language does not call onChange
    fireEvent.click(items[0]);
    expect(onChange).not.toHaveBeenCalled();

    // Clicking different language calls onChange with code
    fireEvent.click(items[1]);
    expect(onChange).toHaveBeenCalledWith('uk');
  });

  it('renders mobile variant with icon-only trigger and activator component', () => {
    // extra case: mobile branch uses activatorComponent and hideIcon true
    isDesktop = false;
    const onChange = vi.fn();
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={onChange} />);

    const dd = screen.getByTestId('dropdown');
    expect(dd).toHaveAttribute('data-hideicon', 'true');
    expect(dd).toHaveAttribute('data-has-activator', 'true');
    // Trigger has only LanguageIcon, no text code
    expect(screen.getByTestId('trigger')).toContainElement(screen.getByTestId('language-icon'));
    expect(screen.getByTestId('trigger')).not.toHaveTextContent('EN');
  });

  it('returns null when languageList is empty', () => {
    const { container } = render(<LanguageSwitcher language="en" languageList={[]} onChange={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('hides dropdown icon on desktop when hideDropdownIcon is true', () => {
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={vi.fn()} hideDropdownIcon />);
    expect(screen.getByTestId('dropdown')).toHaveAttribute('data-hideicon', 'true');
  });

  it('capitalizes only first letter of language code when capitalizeLabel is true', () => {
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={vi.fn()} capitalizeLabel />);
    expect(screen.getByTestId('trigger')).toHaveTextContent('En');
    expect(screen.getByTestId('trigger')).not.toHaveTextContent('EN');
  });

  it('keeps the text trigger on mobile when showLabelOnMobile is true', () => {
    isDesktop = false;
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={vi.fn()} showLabelOnMobile />);

    const dd = screen.getByTestId('dropdown');
    expect(dd).toHaveAttribute('data-hideicon', 'false');
    expect(dd).toHaveAttribute('data-has-activator', 'false');
    expect(screen.getByTestId('trigger')).toHaveTextContent('EN');
  });

  it('hides the globe icon when hideLanguageIcon is true', () => {
    render(<LanguageSwitcher language="en" languageList={['en', 'uk']} onChange={vi.fn()} hideLanguageIcon />);
    expect(screen.queryByTestId('language-icon')).toBeNull();
    expect(screen.getByTestId('trigger')).toHaveTextContent('EN');
  });

  it('passes a custom dropdown icon to the dropdown menu', () => {
    const icon = <i data-xpath="caret" />;
    render(<LanguageSwitcher language="en" languageList={['en']} onChange={vi.fn()} dropdownIcon={icon} />);
    expect(ddStore.props.current.iconElement).toBe(icon);
  });
});
