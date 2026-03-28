import type { WithStyles } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import MuiTabs from '@material-ui/core/Tabs';
import { Box } from '@material-ui/core';
import isNumber from 'lodash/isNumber';
import React, { Component } from 'react';

import clsx from 'clsx';
import { createXPathParam } from '#web-components/utils/xPath';
import Typography from '#web-components/components/Typography';
import { type WithMediaQueryProps } from '#web-components/hoc/withMediaQuery';
import { TabPanelProps } from './components/TabPanel/TabPanel';
import MobileTabs from './components/MobileTabs';
import styles from './Tabs.styles';

interface State {
  activeIndex: number;
}

type Props = {
  activeIndex?: number;
  handleIndexChange?: (newIndex: number) => void;
  children: Array<React.ReactElement<TabPanelProps>>;
  onTabChange?: (search: string) => void;
  tabQueryParam?: string;
  tabProps?: {
    'data-xpath'?: string,
  };
  size?: 'large' | 'medium' | 'small',
  hidePanels?: boolean,
  horizontPadding?: number,
  hasBottomBorderRadius?: boolean,
  queryString?: string,
} & WithMediaQueryProps;
// workaround for open issue https://github.com/mui-org/material-ui/issues/17491
export type TabsProps = Props & { classes: Partial<Record<keyof ReturnType<typeof styles>, string>> };

export default class Tabs extends Component<Props & WithStyles<typeof styles>, State> {
  state = {
    activeIndex: 0,
  };

  handleTabChange = (_event: unknown, activeIndex: number) => {
    const { handleIndexChange, onTabChange, tabQueryParam } = this.props;
    const activeCode = this.getActiveCode(activeIndex);
    if (onTabChange) {
      onTabChange(`?${tabQueryParam}=${activeCode}`);
    }

    if (handleIndexChange) {
      handleIndexChange(activeIndex);
    } else {
      this.setState({ activeIndex });
    }
  };

  getActiveCode = (activeIndex: number) => {
    const { children } = this.props;
    let activeCode = '';

    React.Children.forEach<React.ReactElement<TabPanelProps>>(children, ({ props: { code } }, index) => {
      activeCode = index === activeIndex ? code : activeCode;
    });

    return activeCode;
  };

  getActiveIndex = () => {
    const {
      children, activeIndex: activeIndexProps, queryString, tabQueryParam,
    } = this.props;
    if (isNumber(activeIndexProps)) {
      return activeIndexProps;
    }
    if (queryString !== undefined) {
      const activeCode = new URLSearchParams(queryString).get(tabQueryParam || '') || '';
      let activeIndex = 0;
      React.Children.forEach<React.ReactElement<TabPanelProps>>(children, ({ props: { code } }, index) => {
        activeIndex = code === activeCode ? index : activeIndex;
      });
      return activeIndex;
    }
    return this.state.activeIndex;
  };

  getVariant = () => {
    const { size } = this.props;
    switch (size) {
      case 'large': return 'h3';
      case 'small': return 'textSmall';
      default: return 'accentRegular';
    }
  };

  render() {
    const {
      classes,
      children,
      tabProps,
      size = 'medium',
      hidePanels,
      hasBottomBorderRadius,
      isLessThanTabletL,
    } = this.props;
    const { 'data-xpath': tabXpath, ...restTabProps } = tabProps || {};
    const activeIndex = this.getActiveIndex();
    return (
      <div className={classes.root}>
        {isLessThanTabletL ? (
          <MobileTabs
            activeIndex={activeIndex}
            onChange={this.handleTabChange}
          >
            {children}
          </MobileTabs>
        ) : (
          <MuiTabs
            className={clsx([
              classes.tabs,
              hasBottomBorderRadius && classes.tabsWithBorderRadius,
              classes.overflow,
            ])}
            classes={{
              indicator: classes.indicator,
              scroller: classes.overflow,
            }}
            value={activeIndex}
            onChange={this.handleTabChange}
            aria-label="tabs"
            indicatorColor="primary"
          >
            {
            React.Children.map<JSX.Element, React.ReactElement<TabPanelProps>>(
              children,
              ({ props: { title, disabled, code } }) => (
                <Tab
                  label={(
                    <Typography
                      variant={this.getVariant()}
                      component="span"
                      className={clsx({
                        [classes.largeSize]: size === 'large',
                        [classes.mediumSize]: size === 'medium',
                        [classes.smallSize]: size === 'small',
                      })}
                    >
                      {title}
                    </Typography>
                  )}
                  disabled={disabled}
                  disableRipple
                  classes={{ root: classes.tabRoot }}
                  data-xpath={createXPathParam(tabXpath, code)}
                  {...restTabProps}
                />
              ),
            )
          }
          </MuiTabs>
        )}
        <Box className={classes.content}>
          {
            !hidePanels && React.Children.map<JSX.Element, React.ReactElement<TabPanelProps>>(
              children,
              (child, index) => React.cloneElement(
                child,
                {
                  index,
                  activeIndex,
                },
              ),
            )
          }
        </Box>
      </div>
    );
  }
}
