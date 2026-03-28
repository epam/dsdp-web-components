import React from 'react';
import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import { render, cleanup } from '@testing-library/react';

// IMPORTANT: mock first
vi.mock('formiojs', () => {
  const listenersMap = new Map<string, Set<(...args: any[]) => void>>();
  const addListener = (name: string, cb: (...args: any[]) => void) => {
    const set = listenersMap.get(name) || new Set();
    set.add(cb);
    listenersMap.set(name, set);
  };
  const removeListener = (name: string, cb: (...args: any[]) => void) => {
    const set = listenersMap.get(name);
    if (set) {
      set.delete(cb);
    }
  };
  const emitEvent = (name: string, ...args: unknown[]) => {
    const set = listenersMap.get(name);
    set?.forEach((cb) => cb(...args));
  };

  class MockBuilder {
    element: Element;

    options: any;

    instance: any;

    ready: Promise<MockBuilder>;

    setDisplay = vi.fn();

    setForm = vi.fn((formArg: unknown) => { this.instance.form = formArg; });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    constructor(element: Element, form: any, options: any) {
      this.element = element;
      this.options = options;
      this.instance = {
        form,
        schema: { components: [{ key: 'k1' }] },
        on: (name: string, cb: (...args: any[]) => void) => addListener(name, cb),
        off: (name: string, cb: (...args: any[]) => void) => removeListener(name, cb),
        destroy: vi.fn(),
        emit: (name: string, ...args: unknown[]) => emitEvent(name, ...args),
      };
      this.ready = Promise.resolve(this);
    }
  }

  return {
    __esModule: true,
    FormBuilder: MockBuilder,
  };
});

// IMPORTANT: import after the mock
// eslint-disable-next-line import/first, import/no-unresolved
import FormBuilder from '../FormBuilder';

describe('FormBuilder.jsx', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
  });

  const tick = () => new Promise((r) => { setTimeout(r, 0); });

  it('initializes builder, calls onChange on ready, and wires builder events', async () => {
    const onChange = vi.fn();
    const onSaveComponent = vi.fn();
    const onUpdateComponent = vi.fn();
    const onDeleteComponent = vi.fn();
    const onEditComponent = vi.fn();

    const ref = React.createRef<any>();
    const form = { display: 'form', components: [] };
    const options = { some: 'opt' };

    const { unmount } = render(
      <FormBuilder
        ref={ref}
        form={form}
        options={options}
        onChange={onChange}
        onSaveComponent={onSaveComponent}
        onUpdateComponent={onUpdateComponent}
        onDeleteComponent={onDeleteComponent}
        onEditComponent={onEditComponent}
      />,
    );

    // builderRef.current is set synchronously, but ready.then(...) callbacks are async
    await tick();

    // onChange is called after ready.then
    expect(onChange).toHaveBeenCalledTimes(1);

    // validate schema proxying in onChange
    const [_formArg, schemaArg] = onChange.mock.calls[0];
    expect(schemaArg.components).toEqual([{ key: 'k1' }]);

    // fire builder events; they should invoke both emitters and onChange hooks (for configured ones)
    ref.current.instance.emit('saveComponent', { foo: 1 });
    ref.current.instance.emit('updateComponent', { bar: 2 });
    ref.current.instance.emit('removeComponent', { baz: 3 });
    ref.current.instance.emit('editComponent', { q: 4 });

    await tick();

    expect(onSaveComponent).toHaveBeenCalledTimes(1);
    // update and remove both trigger onChange re-wiring too
    expect(onUpdateComponent).toHaveBeenCalledTimes(1);
    expect(onDeleteComponent).toHaveBeenCalledTimes(1);
    expect(onEditComponent).toHaveBeenCalledTimes(1);

    // onChange: initial 1 + at least 2 more from update/remove wiring
    expect(onChange.mock.calls.length).toBeGreaterThanOrEqual(3);

    // on unmount destroy(true) must be called
    const destroySpy = ref.current.instance.destroy as ReturnType<typeof vi.fn>;
    unmount();
    expect(destroySpy).toHaveBeenCalledWith(true);
  });

  it('setDisplay is called when form.display changes', async () => {
    const ref = React.createRef<any>();

    const { rerender } = render(
      <FormBuilder ref={ref} form={{ display: 'form' }} options={{}} />,
    );

    await tick();

    rerender(<FormBuilder ref={ref} form={{ display: 'wizard' }} options={{}} />);
    await tick();

    expect(ref.current.setDisplay).toHaveBeenCalledTimes(1);
    expect(ref.current.setDisplay).toHaveBeenCalledWith('wizard');
  });

  it('setForm is called when form with components changes', async () => {
    const ref = React.createRef<any>();

    const { rerender } = render(
      <FormBuilder ref={ref} form={{ display: 'form' }} options={{}} />,
    );

    await tick();

    const nextForm = { display: 'form', components: [{ key: 'new' }] };
    rerender(<FormBuilder ref={ref} form={nextForm} options={{}} />);
    await tick();

    expect(ref.current.setForm).toHaveBeenCalledTimes(1);
    expect(ref.current.setForm).toHaveBeenCalledWith(nextForm);
    expect(ref.current.instance.form).toBe(nextForm);
  });

  it('initializes once even if form provided later (second effect path)', async () => {
    const ref = React.createRef<any>();

    const { rerender } = render(
      <FormBuilder ref={ref} form={{}} options={{}} />,
    );

    // provide form afterwards - initializeBuilder is invoked via second useEffect
    const laterForm = { display: 'form', components: [] };
    rerender(<FormBuilder ref={ref} form={laterForm} options={{}} />);

    await tick();
    expect(ref.current).toBeTruthy();
    expect(ref.current.instance.form).toEqual(laterForm);
  });
});
