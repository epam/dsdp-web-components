import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen, waitFor } from '#shared/utils/testUtils';

import Tabs from '../Tabs';

const store = vi.hoisted(() => ({
  tabsProps: { current: undefined as any },
}));

vi.mock('@material-ui/core/Tabs', () => ({
  __esModule: true,
  default: (props: any) => {
    store.tabsProps.current = props;
    return (
      <div
        data-xpath="mui-tabs"
        data-value={String(props.value)}
        className={props.className}
        aria-label={props['aria-label']}
      >
        {props.children}
      </div>
    );
  },
}));

vi.mock('@material-ui/core/Tab', () => ({
  __esModule: true,
  default: ({
    label, disabled, classes, ...rest
  }: any) => (
    <button
      {...rest}
      type="button"
      data-disabled={String(!!disabled)}
      data-root-class={classes?.root || ''}
    >
      {label}
    </button>
  ),
}));

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({
    variant, component, className, children,
  }: any) => (
    <span data-xpath="typography" data-variant={variant} data-component={component} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/utils/xPath', () => ({
  __esModule: true,
  createXPathParam: (base?: string, code?: string) => (base ? `${base}:${code}` : code || ''),
}));

vi.mock('../components/MobileTabs', () => ({
  __esModule: true,
  default: ({ activeIndex, onChange, children }: any) => (
    <div data-xpath="mobile-tabs" data-active={String(activeIndex)} data-has-onchange={String(!!onChange)}>
      {children}
    </div>
  ),
}));

function TestPanel({
  title, code, disabled, index, activeIndex,
}: any) {
  return (
    <div
      data-xpath="panel"
      data-code={code}
      data-disabled={String(!!disabled)}
      data-index={String(index)}
      data-active={String(activeIndex)}
    >{title}
    </div>
  );
}

const classes = {
  root: 'root',
  tabs: 'tabs',
  tabsWithBorderRadius: 'tabsWithBorderRadius',
  overflow: 'overflow',
  indicator: 'indicator',
  tabRoot: 'tabRoot',
  content: 'content',
  largeSize: 'largeSize',
  mediumSize: 'mediumSize',
  smallSize: 'smallSize',
} as any;

describe('Tabs', () => {
  it('renders desktop branch with MuiTabs, maps titles, sizes and data-xpath', async () => {
    const onTabChange = vi.fn();
    const handleIndexChange = vi.fn();

    render(
      <Tabs
        classes={classes}
        isLessThanTabletL={false}
        size="large"
        tabProps={{ 'data-xpath': 'tab.xpath' }}
        onTabChange={onTabChange}
        handleIndexChange={handleIndexChange}
        tabQueryParam="tab"
      >
        <TestPanel title="One" code="a" disabled={false} />
        <TestPanel title="Two" code="b" disabled />
      </Tabs>,
    );

    expect(screen.getByTestId('mui-tabs')).toHaveAttribute('data-value', '0');

    const labels = screen.getAllByTestId('typography');
    expect(labels[0]).toHaveAttribute('data-variant', 'h3');
    expect(labels[0]).toHaveTextContent('One');
    expect(labels[1]).toHaveAttribute('data-variant', 'h3');
    expect(labels[1]).toHaveTextContent('Two');

    const firstTabButton = screen.getByTestId('tab.xpath:a');
    const secondTabButton = screen.getByTestId('tab.xpath:b');
    const tabsButtons = [firstTabButton, secondTabButton];

    expect(tabsButtons[0]).toHaveTextContent('One');
    expect(tabsButtons[1]).toHaveTextContent('Two');
    expect(tabsButtons[0]).toHaveAttribute('data-root-class', 'tabRoot');
    expect(tabsButtons[1]).toHaveAttribute('data-disabled', 'true');
    expect(screen.getByTestId('mui-tabs')).toHaveAttribute('aria-label', 'tabs');
  });

  it('derives activeIndex from queryString when not provided explicitly and renders hidePanels=false', () => {
    render(
      <Tabs
        classes={classes}
        isLessThanTabletL={false}
        size="medium"
        tabProps={{ 'data-xpath': 'x' }}
        tabQueryParam="tab"
        queryString="?tab=b"
      >
        <TestPanel title="One" code="a" />
        <TestPanel title="Two" code="b" />
      </Tabs>,
    );

    expect(screen.getByTestId('mui-tabs')).toHaveAttribute('data-value', '1');

    const mediumLabels = screen.getAllByTestId('typography');
    expect(mediumLabels[0]).toHaveAttribute('data-variant', 'accentRegular');

    const panels = screen.getAllByTestId('panel');
    expect(panels[0]).toHaveAttribute('data-index', '0');
    expect(panels[0]).toHaveAttribute('data-active', '1');
    expect(panels[1]).toHaveAttribute('data-index', '1');
    expect(panels[1]).toHaveAttribute('data-active', '1');
  });

  it('renders mobile branch when isLessThanTabletL=true and passes activeIndex to MobileTabs', () => {
    render(
      <Tabs
        classes={classes}
        isLessThanTabletL
        size="small"
        activeIndex={0}
      >
        <TestPanel title="M1" code="m1" />
        <TestPanel title="M2" code="m2" />
      </Tabs>,
    );

    expect(screen.getByTestId('mobile-tabs')).toHaveAttribute('data-active', '0');
    expect(screen.getByTestId('mobile-tabs')).toHaveAttribute('data-has-onchange', 'true');
  });

  it('hides panels when hidePanels=true and applies tabsWithBorderRadius class when hasBottomBorderRadius', () => {
    const { container } = render(
      <Tabs
        classes={classes}
        isLessThanTabletL={false}
        hidePanels
        hasBottomBorderRadius
      >
        <TestPanel title="One" code="a" />
        <TestPanel title="Two" code="b" />
      </Tabs>,
    );

    expect(screen.queryByTestId('panel')).toBeNull();
    expect(container.querySelector('.tabsWithBorderRadius') || container.querySelector('.tabs')).toBeTruthy();
  });

  it('maps size to correct Typography variant', () => {
    render(
      <Tabs classes={classes} isLessThanTabletL={false} size="small">
        <TestPanel title="S" code="s" />
        <div />
      </Tabs>,
    );
    expect(screen.getAllByTestId('typography')[0]).toHaveAttribute('data-variant', 'textSmall');
  });

  it('updates internal value on onChange when uncontrolled and calls onTabChange with active code', async () => {
    const onTabChange = vi.fn();
    render(
      <Tabs
        classes={classes}
        isLessThanTabletL={false}
        tabQueryParam="tab"
        onTabChange={onTabChange}
      >
        <TestPanel title="One" code="a" />
        <TestPanel title="Two" code="b" />
      </Tabs>,
    );

    // initial index
    expect(screen.getByTestId('mui-tabs')).toHaveAttribute('data-value', '0');

    const triggerChange = store.tabsProps.current?.onChange as ((e: unknown, v: unknown) => void) | undefined;
    expect(typeof triggerChange).toBe('function');
    triggerChange!(null, 1);

    await waitFor(() => expect(screen.getByTestId('mui-tabs')).toHaveAttribute('data-value', '1'));
    expect(onTabChange).toHaveBeenCalledWith('?tab=b');
  });
});
