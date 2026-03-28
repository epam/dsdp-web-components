/* eslint-disable default-case */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-classes-per-file */
import { Grow } from '@material-ui/core';
import React, { Component, ReactNode, ReactElement } from 'react';

/**
 * Interface for Switch component props
 */
interface SwitchProps {
  condition: string | number | boolean | ((value: any) => boolean);
  children: ReactNode;
}

/**
 * Interface for Case component props
 */
interface CaseProps {
  // eslint-disable-next-line react/no-unused-prop-types
  value: string | number | boolean;
  children: ReactNode;
}

/**
 * Interface for Default component props
 */
interface DefaultProps {
  children: ReactNode;
}

/**
 * Case component for Switch
 *
 * Case parameters:
 * value {any} is anchor for Switch
 */
class Case extends Component<CaseProps> {
  static componentName = 'case';

  render(): React.ReactNode {
    const { children } = this.props;
    return children;
  }
}

/**
 * Default component for Switch
 */
class Default extends Component<DefaultProps> {
  static componentName = 'default';

  render(): React.ReactNode {
    const { children } = this.props;
    return children;
  }
}

/**
 * Type guard to check if an element is a Case or Default component
 */
function isCaseOrDefaultElement(element: React.ReactElement): element is React.ReactElement<CaseProps | DefaultProps> {
  return (
    element.type === Case
    || element.type === Default
    || (typeof element.type === 'function'
      && ('componentName' in element.type)
      // eslint-disable-next-line no-mixed-operators
      && (element.type as any).componentName === 'case'
      // eslint-disable-next-line no-mixed-operators
      || (element.type as any).componentName === 'default')
  );
}

/**
 * Switch component for React
 *
 * Switch parameters:
 * condition {String | Function} is condition for choice children component
 */
class Switch extends Component<SwitchProps> {
  getChildren(): ReactElement[] {
    const cases: ReactElement[] = [];
    const defaults: ReactElement[] = [];
    const { condition, children } = this.props;

    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && isCaseOrDefaultElement(child)) {
        const { componentName } = child.type as any;

        switch (componentName) {
          case 'case':
            if (typeof condition === 'function') {
              if (condition((child.props as CaseProps).value)) {
                cases.push(child);
              }
            } else if (condition === (child.props as CaseProps).value) {
              cases.push(child);
            }
            break;
          case 'default':
            defaults.push(child);
            break;
        }
      }
    });

    if (cases.length > 0) {
      return cases;
    }
    return defaults;
  }

  render(): React.ReactNode {
    const children = this.getChildren();
    return children.length === 0 ? null : (<Grow>{children[0]}</Grow>);
  }
}

export { Case, Default, Switch };
