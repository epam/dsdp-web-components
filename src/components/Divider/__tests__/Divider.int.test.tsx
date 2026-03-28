import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import Divider from '../index';

const store = vi.hoisted(() => ({
  lastUseStylesProps: undefined as any,
}));

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    // useStyles mock: capture the props passed from component
    makeStyles: () => (props?: any) => {
      store.lastUseStylesProps = props;
      return { root: 'root' };
    },
    Divider: ({ classes, className, ...rest }: any) => (
      <hr
        data-xpath="mui-divider"
        data-classes={Object.keys(classes || {}).join(',')}
        className={className}
        {...rest}
      />
    ),
  };
});

describe('Divider (web-components)', () => {
  it('renders MUI Divider and forwards classes + className', () => {
    render(<Divider className="extra" />);
    const hr = screen.getByTestId('mui-divider');
    expect(hr).toBeInTheDocument();
    expect(hr).toHaveClass('extra');
    expect(hr).toHaveAttribute('data-classes', 'root');
    expect(store.lastUseStylesProps).toEqual({ color: undefined });
  });

  it('passes color prop into styles props', () => {
    render(<Divider color="#123456" className="c" />);
    const hr = screen.getByTestId('mui-divider');
    expect(hr).toHaveClass('c');
    expect(store.lastUseStylesProps).toEqual({ color: '#123456' });
  });
});
