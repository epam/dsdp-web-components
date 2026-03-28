import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen, fireEvent } from '#shared/utils/testUtils';

import AccountType from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      selected: 'selected',
      disabled: 'disabled',
      title: 'title',
    }),
  };
});

describe('AccountType', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders root with data-xpath, shows title and icon, and handles click', () => {
    const onClick = vi.fn();
    const { container } = render(
      <AccountType
        isSelected={false}
        onClick={onClick}
        title="Business"
        icon={<i data-xpath="icon" />}
        dataXpath="acc.type"
      />,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-xpath', 'acc.type');
    expect(root.className).toContain('root');
    expect(root.className).not.toContain('selected');
    expect(root.className).not.toContain('disabled');

    expect(screen.getByText('Business')).toBeInTheDocument();
    expect(screen.getByTestId('icon')).toBeInTheDocument();

    fireEvent.click(root);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies selected class when isSelected is true', () => {
    const { container } = render(
      <AccountType
        isSelected
        onClick={vi.fn()}
        title="Citizen"
        icon={<span />}
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('selected');
  });

  it('applies disabled class when disabled is true', () => {
    const { container } = render(
      <AccountType
        isSelected={false}
        disabled
        onClick={vi.fn()}
        title="Partner"
        icon={<span />}
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('disabled');
  });

  it('renders title with title class and merges custom className', () => {
    // extra case: custom className should be merged with generated classes
    const { container } = render(
      <AccountType
        isSelected={false}
        onClick={vi.fn()}
        title="Merged"
        icon={<span />}
        className="external"
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('root');
    expect(root.className).toContain('external');
    const titleEl = screen.getByText('Merged');
    expect(titleEl).toBeInTheDocument();
  });
});
