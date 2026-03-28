// eslint-disable-next-line max-classes-per-file
import {
  describe, it, expect, afterEach,
} from 'vitest';
import {
  screen, waitFor, act, within,
} from '@testing-library/react';
import BaseReactComponent from '../ReactComponent';

// A real subclass which mounts a simple React class component into the provided element using React 18 root API.
// This exercises the full lifecycle of ReactComponent without stubbing the base class behavior.
class TestReactComponent extends BaseReactComponent {
  private _root: import('react-dom/client').Root | null = null;

  async attachReact(element: Element, ref: (element: Element) => void): Promise<void> {
    const ReactDOMClient = await import('react-dom/client');
    const ReactDom = await import('react-dom');
    const ReactLib = await import('react');

    type InnerProps = { initial?: unknown, onReady?: (inst: any) => void };
    class Inner extends ReactLib.Component<InnerProps, { value: unknown }> {
      constructor(props: InnerProps) {
        super(props);
        this.state = { value: props.initial ?? null };
        // @ts-expect-error pass component instance reference to reactInstance setter
        ref(this);
      }

      componentDidMount() {
        // @ts-expect-error pass component instance reference to reactInstance setter
        ref(this);
      }

      render() {
        return ReactLib.createElement(
          'div',
          { 'data-xpath': 'inner', 'data-value': this.state.value ?? '' },
          String(this.state.value),
        );
      }
    }

    this._root = ReactDOMClient.createRoot(element as HTMLElement);
    const initial = (this as any).defaultValue;
    this._root.render(ReactLib.createElement(Inner, { initial }));

    ReactDom.flushSync(() => {
      this._root!.render(ReactLib.createElement(Inner, { initial }));
    });
  }

  detachReact(): void {
    if (this._root) {
      this._root.unmount();
      this._root = null;
    }
  }

  // Make validate observable
  // eslint-disable-next-line class-methods-use-this
  validate(): boolean {
    return true;
  }
}

function createHost() {
  const host = document.createElement('div');
  document.body.appendChild(host);
  return host;
}

describe('ReactComponent integration', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders ref container markup via render()', () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true,
      },
      {},
      {},
    );
    const html = cmp.render();
    expect(html).toContain(`react-${cmp.id}`);
  });

  it('attach() mounts a real React class instance and respects defaultValue', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true, defaultValue: 'init',
      },
      {},
      {},
    );

    const host = createHost();
    host.innerHTML = cmp.render();

    await cmp.attach(host);
    const node = await screen.findByTestId('inner');

    expect(node).toHaveAttribute('data-value', 'init');
  });

  it('setValue() updates React instance state after attach', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true, defaultValue: 'init',
      },
      {},
      {},
    );

    const host = createHost();
    host.innerHTML = cmp.render();
    await cmp.attach(host);

    // ensure mounted
    await waitFor(() => within(host).getByTestId('inner'));

    await act(async () => {
      cmp.setValue('updated');
    });

    await waitFor(() => {
      expect(screen.getByTestId('inner')).toHaveAttribute('data-value', 'updated');
    });

    host.remove();
  });

  it('setValue() before attach defers update and applies it on first attach', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true,
      },
      {},
      {},
    );

    // set before attach (should be deferred)
    const changedEarly = cmp.setValue('early');
    expect(typeof changedEarly).toBe('boolean');

    const host = document.createElement('div');
    document.body.appendChild(host);

    await act(async () => {
      host.innerHTML = cmp.render();
      await cmp.attach(host);
    });

    // Ensure the inner component is mounted within this host
    await waitFor(() => {
      expect(within(host).getByTestId('inner')).toBeInTheDocument();
    });

    // ensure mounted and state applied
    await waitFor(() => {
      expect(screen.getByTestId('inner')).toHaveAttribute('data-value', 'early');
    });

    host.remove();
  });

  it('updateValue() returns change status and stores dataValue', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true, defaultValue: 'A',
      },
      {},
      {},
    );

    const host = createHost();
    host.innerHTML = cmp.render();
    await cmp.attach(host);

    let changed = cmp.updateValue('B');
    expect(changed).toBe(true);

    changed = cmp.updateValue('B');
    expect(changed).toBe(false);
  });

  it('getValue() returns current inner state when reactInstance exists', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true, defaultValue: 'X',
      },
      {},
      {},
    );

    const host = createHost();
    host.innerHTML = cmp.render();
    await cmp.attach(host);

    expect(cmp.getValue()).toBe('X');
    await act(async () => {
      cmp.setValue('Y');
    });

    await waitFor(() => {
      expect(within(host).getByTestId('inner')).toHaveAttribute('data-value', 'Y');
      expect(cmp.getValue()).toBe('Y');
    });
  });

  it('checkValidity() chains super validation and custom validate()', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true,
      },
      {},
      {},
    );
    const host = createHost();
    host.innerHTML = cmp.render();
    await cmp.attach(host);

    expect(cmp.checkValidity({}, false, {})).toBe(true);
  });

  it('detach() unmounts React root safely', async () => {
    const cmp = new TestReactComponent(
      {
        type: 'textfield', key: 'rc', input: true, tableView: true, defaultValue: 'Z',
      },
      {},
      {},
    );

    const host = createHost();
    host.innerHTML = cmp.render();
    await cmp.attach(host);

    // Ensure mounted
    await screen.findByTestId('inner');

    expect(() => cmp.detach()).not.toThrow();
  });
});
