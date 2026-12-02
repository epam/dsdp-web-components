import React from 'react';
import '@testing-library/jest-dom';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import UserInfo from '../index';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      if (key === 'profile.signInfo') return 'Can sign applications';
      return key;
    },
  }),
}));

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      name: 'name',
    }),
    Box: ({ children, ...rest }: any) => (
      <div data-xpath="box" {...rest}>
        {children}
      </div>
    ),
    Grid: ({
      container, item, xs, tabletL, children, ...rest
    }: any) => (
      <div
        data-xpath="grid"
        data-container={String(!!container)}
        data-item={String(!!item)}
        data-xs={xs ?? ''}
        data-tabletL={tabletL ?? ''}
        {...rest}
      >
        {children}
      </div>
    ),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, className, component, children, ...rest
  }: any) => (
    <span
      data-xpath="typography"
      data-variant={variant}
      data-component={component || ''}
      className={className}
      {...rest}
    >
      {children}
    </span>
  ),
}));

describe('EntityInfo', () => {
  it('renders name and lists user info properties from data prop', () => {
    const data = [
      {
        label: 'Personal ID',
        value: 'ID12345',
        dataXpath: { text: 'user.pin.value' },
      },
      {
        label: 'Organization ID',
        value: '1002345671',
        dataXpath: { text: 'user.voen.value' },
      },
      {
        label: 'Organization Name',
        value: 'Example Technology LLC',
        dataXpath: { text: 'user.organizationName.value' },
      },
      {
        label: 'Position',
        value: 'Director',
        dataXpath: { text: 'user.position.value' },
      },
    ];
    const { container } = render(<UserInfo name="John Doe" data={data} />);

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('root');

    expect(screen.getByText('John Doe')).toBeInTheDocument();

    expect(screen.getByText('Personal ID')).toBeInTheDocument();
    expect(screen.getByText('ID12345')).toBeInTheDocument();
    expect(screen.getByText('Organization ID')).toBeInTheDocument();
    expect(screen.getByText('1002345671')).toBeInTheDocument();
    expect(screen.getByText('Organization Name')).toBeInTheDocument();
    expect(screen.getByText('Example Technology LLC')).toBeInTheDocument();
    expect(screen.getByText('Position')).toBeInTheDocument();
    expect(screen.getByText('Director')).toBeInTheDocument();
  });

  it('renders only properties that are present in data prop', () => {
    const data = [
      {
        label: 'Organization ID',
        value: '1234567890',
        dataXpath: { text: 'user.voen.value' },
      },
    ];
    render(<UserInfo name="Organization Name" data={data} />);

    expect(screen.getByText('Organization Name')).toBeInTheDocument();
    expect(screen.getByText('Organization ID')).toBeInTheDocument();
    expect(screen.getByText('1234567890')).toBeInTheDocument();

    expect(screen.queryByText('Personal ID')).not.toBeInTheDocument();
    expect(screen.queryByText('Organization Name', { selector: 'span[data-xpath="typography"] + div label' }))
      .not.toBeInTheDocument();
  });

  it('renders fullName when provided, falls back to name', () => {
    const data = [
      {
        label: 'Personal ID',
        value: 'ID12345',
        dataXpath: { text: 'user.pin.value' },
      },
    ];
    const { rerender } = render(<UserInfo name="John" fullName="John Doe" data={data} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();

    rerender(<UserInfo name="John" data={data} />);

    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });

  it('renders stamp indicator when hasStamp is true', () => {
    const data = [
      {
        label: 'Personal ID',
        value: 'ID12345',
        dataXpath: { text: 'user.pin.value' },
      },
    ];
    const { rerender } = render(<UserInfo name="John Doe" hasStamp data={data} />);

    expect(screen.getByText('Can sign applications')).toBeInTheDocument();

    rerender(<UserInfo name="John Doe" data={data} />);

    expect(screen.queryByText('Can sign applications')).not.toBeInTheDocument();
  });
});
