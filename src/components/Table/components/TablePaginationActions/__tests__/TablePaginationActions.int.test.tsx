import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '#shared/utils/testUtils';
import TablePaginationActions from '../TablePaginationActions';

vi.mock('#web-components/components/IconButton', () => ({
  __esModule: true,
  default: ({
    onClick, disabled, children, ...rest
  }: any) => (
    <button type="button" onClick={onClick} disabled={!!disabled} data-xpath="icon-button" {...rest}>
      {children}
    </button>
  ),
}));

vi.mock('@material-ui/icons/FirstPage', () => ({
  __esModule: true,
  default: () => <i data-xpath="first-icon" />,
}));
vi.mock('@material-ui/icons/KeyboardArrowLeft', () => ({
  __esModule: true,
  default: () => <i data-xpath="prev-icon" />,
}));
vi.mock('@material-ui/icons/KeyboardArrowRight', () => ({
  __esModule: true,
  default: () => <i data-xpath="next-icon" />,
}));
vi.mock('@material-ui/icons/LastPage', () => ({
  __esModule: true,
  default: () => <i data-xpath="last-icon" />,
}));

describe('TablePaginationActions', () => {
  const aria = {
    firstPage: 'First page',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    lastPage: 'Last page',
  };

  it('renders all controls and changes pages correctly when total is known', async () => {
    const onPageChange = vi.fn();
    const dataXpath = {
      tableFirstPage: 'xp-first',
      tablePrevPage: 'xp-prev',
      tableNextPage: 'xp-next',
      tableLastPage: 'xp-last',
    };

    render(
      <TablePaginationActions
        isTotalKnown
        count={100}
        page={1}
        rowsPerPage={10}
        onPageChange={onPageChange}
        ariaLabel={aria}
        data-xpath={dataXpath}
      />,
    );

    const first = screen.getByLabelText(aria.firstPage);
    const prev = screen.getByLabelText(aria.prevPage);
    const next = screen.getByLabelText(aria.nextPage);
    const last = screen.getByLabelText(aria.lastPage);

    expect(first).toHaveAttribute('data-xpath', 'xp-first');
    expect(prev).toHaveAttribute('data-xpath', 'xp-prev');
    expect(next).toHaveAttribute('data-xpath', 'xp-next');
    expect(last).toHaveAttribute('data-xpath', 'xp-last');

    expect(first).not.toBeDisabled();
    expect(prev).not.toBeDisabled();
    expect(next).not.toBeDisabled();
    expect(last).not.toBeDisabled();

    await userEvent.click(first);
    await userEvent.click(prev);
    await userEvent.click(next);
    await userEvent.click(last);

    expect(onPageChange).toHaveBeenCalledTimes(4);
    expect(onPageChange.mock.calls[0][1]).toBe(0);
    expect(onPageChange.mock.calls[1][1]).toBe(0);
    expect(onPageChange.mock.calls[2][1]).toBe(2);
    expect(onPageChange.mock.calls[3][1]).toBe(9);
  });

  it('disables first/prev on the first page and keeps next/last enabled', async () => {
    const onPageChange = vi.fn();

    render(
      <TablePaginationActions
        isTotalKnown
        count={50}
        page={0}
        rowsPerPage={10}
        onPageChange={onPageChange}
        ariaLabel={aria}
      />,
    );

    const first = screen.getByLabelText(aria.firstPage);
    const prev = screen.getByLabelText(aria.prevPage);
    const next = screen.getByLabelText(aria.nextPage);
    const last = screen.getByLabelText(aria.lastPage);

    expect(first).toBeDisabled();
    expect(prev).toBeDisabled();
    expect(next).not.toBeDisabled();
    expect(last).not.toBeDisabled();

    await userEvent.click(first);
    await userEvent.click(prev);
    expect(onPageChange).not.toHaveBeenCalled();

    await userEvent.click(next);
    await userEvent.click(last);
    expect(onPageChange).toHaveBeenCalledTimes(2);
    expect(onPageChange.mock.calls[0][1]).toBe(1);
    expect(onPageChange.mock.calls[1][1]).toBe(4);
  });

  it('hides last page when total is unknown and disables next when disableNextPage=true', async () => {
    const onPageChange = vi.fn();

    render(
      <TablePaginationActions
        isTotalKnown={false}
        disableNextPage
        count={100}
        page={3}
        rowsPerPage={10}
        onPageChange={onPageChange}
        ariaLabel={aria}
      />,
    );

    const next = screen.getByLabelText(aria.nextPage);
    expect(next).toBeDisabled();
    expect(screen.queryByLabelText(aria.lastPage)).toBeNull();
  });
});
