import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import Loader from '../index';

vi.mock('@material-ui/core', async (importOriginal) => {
  const real = await importOriginal<typeof import('@material-ui/core')>();
  return {
    ...real,
    makeStyles: () => () => ({
      root: 'root',
      hide: 'hide',
      loaderBox: 'loaderBox',
      whiteStroke: 'whiteStroke',
      rotatableUnitOverflow: 'rotatableUnitOverflow',
      rotatableUnit: 'rotatableUnit',
      loaderBorder: 'loaderBorder',
      loader: 'loader',
      description: 'description',
    }),
    useTheme: () => ({
      colors: {
        pageElements: {
          loader: {
            descriptionBackground: '#ff00aa',
          },
        },
      },
    }),
  };
});

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typography" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

describe('Loader', () => {
  it(
    'renders root with classes, loaderBox visibility by showLoaderContent, icon injection, svg fill from theme',
    () => {
      const { container, rerender } = render(
        <Loader
          className="custom"
          show
          showLoaderContent={false}
          loaderIcon={<div data-xpath="icon">ICON</div>}
          data-xpath="comp.loader"
        />,
      );

      const root = container.querySelector('.root') as HTMLElement;
      expect(root).toBeInTheDocument();
      expect(root.className).toContain('custom');
      expect(root).not.toHaveClass('hide');
      expect(root).toHaveAttribute('data-xpath', 'comp.loader');

      const box = container.querySelector('.loaderBox') as HTMLElement;
      expect(box).toHaveClass('hide');

      // svg path fill is taken from theme
      const path = container.querySelector('.loaderBorder svg path') as SVGPathElement;
      expect(path).toBeInTheDocument();
      expect(path.getAttribute('fill')).toBe('#ff00aa');

      // loader icon rendered inside loader container
      const iconWrap = container.querySelector('.loader') as HTMLElement;
      expect(iconWrap).toContainElement(screen.getByTestId('icon'));

      // show content switches visibility
      rerender(
        <Loader
          className="custom"
          show
          showLoaderContent
          loaderIcon={<div data-xpath="icon">ICON</div>}
          data-xpath="comp.loader"
        />,
      );
      expect(container.querySelector('.loaderBox')!).not.toHaveClass('hide');
    },
  );

  it('applies hide when show=false and renders description with Typography h7', () => {
    // extra case: hide root and show description
    const { container } = render(
      <Loader
        className="c"
        show={false}
        showLoaderContent
        description="Please wait..."
        loaderIcon={<div />}
      />,
    );

    const root = container.querySelector('.root') as HTMLElement;
    expect(root).toHaveClass('hide');

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveAttribute('data-variant', 'h7');
    expect(typo).toHaveClass('description');
    expect(typo).toHaveTextContent('Please wait...');
  });

  it('applies descriptionClassName to the description alongside the default class', () => {
    render(
      <Loader
        showLoaderContent
        description="Please wait..."
        descriptionClassName="customDescription"
        loaderIcon={<div />}
      />,
    );

    const typo = screen.getByTestId('typography');
    expect(typo).toHaveClass('description');
    expect(typo).toHaveClass('customDescription');
  });
});
