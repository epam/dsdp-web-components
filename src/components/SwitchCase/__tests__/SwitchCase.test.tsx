import React from 'react';
import {
  describe, it, expect,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import { Case, Default, Switch } from '../SwitchCase';

describe('SwitchCase components', () => {
  it('renders matching Case by value and not Default', () => {
    render(
      <Switch condition="a">
        <Case value="a"><span>Matched A</span></Case>
        <Default><span>Fallback</span></Default>
      </Switch>,
    );

    expect(screen.getByText('Matched A')).toBeInTheDocument();
    expect(screen.queryByText('Fallback')).toBeNull();
  });

  it('selects Case when condition is a predicate function', () => {
    render(
      <Switch condition={(v: any) => v === 42}>
        <Case value={41}>No</Case>
        <Case value={42}><div>Yes 42</div></Case>
        <Default><div>Default</div></Default>
      </Switch>,
    );

    expect(screen.getByText('Yes 42')).toBeInTheDocument();
    expect(screen.queryByText('Default')).toBeNull();
  });

  it('falls back to Default when no Case matches', () => {
    render(
      <Switch condition="nomatch">
        <Case value="x">X</Case>
        <Default><p>Default Content</p></Default>
      </Switch>,
    );

    expect(screen.getByText('Default Content')).toBeInTheDocument();
  });

  it('returns null when there are no matching children', () => {
    const { container } = render(<Switch condition="x" />);
    expect(container.firstChild).toBeNull();
  });

  it('supports functional components exposing componentName property', () => {
    const FuncCase = (props: any) => <span>{props.children}</span>;
    (FuncCase as any).componentName = 'case';

    render(
      <Switch condition="val">
        <FuncCase value="val">Functional Match</FuncCase>
        <Default>Def</Default>
      </Switch>,
    );

    expect(screen.getByText('Functional Match')).toBeInTheDocument();
    expect(screen.queryByText('Def')).toBeNull();
  });

  // Extra case: ignores invalid children that are not React elements
  it('ignores non-elements inside children', () => {
    render(
      <Switch condition="a">
        {null}
        text
        <Case value="a">Real</Case>
      </Switch>,
    );

    expect(screen.getByText('Real')).toBeInTheDocument();
  });
});
