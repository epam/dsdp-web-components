/* eslint-disable react/no-unused-class-component-methods */
/* eslint-disable @typescript-eslint/no-explicit-any */

declare module 'formiojs/WebformBuilder' {
  // import Component from './components/_classes/component/Component';
  // import Webform    from './Webform';
  // import { GlobalFormio as Formio } from './Formio';

  /* --- * * Builder meta-data * * --- */
  type Webform = any;
  type Component = import('formiojs/types/components/_classes/component/component').default;

  export interface BuilderComponentInfo {
    /** e.g. “textfield”, “select”, “address”, … */
    key: string;
    /** Visible label in the sidebar. */
    title?: string;
    /** Parent group (“basic”, “data”, a custom group, …) */
    group?: string;
    /** Sort-order inside its group. */
    weight?: number;
    /** Hide from the builder completely. */
    ignore?: boolean;
    /** Hide only from “Add New” (can still be present in a form schema). */
    ignoreForForm?: boolean;
    /** Forbids having more than one sibling of the same type/key. */
    disableSiblings?: boolean;
    /** Only one instance allowed per form. */
    uniqueComponent?: boolean;
    /** The component’s schema as it will be inserted into the form. */
    schema: any;
    /** Anything else supplied by a custom component. */
    [key: string]: any;
  }

  export interface BuilderGroup {
    title: string;
    key: string;
    weight: number;
    /** Group expanded by default. */
    default?: boolean;
    /** Whether the group itself should be hidden. */
    ignore?: boolean;

    /* Sub-groups (used e.g. for resource forms) */
    subgroups: BuilderGroup[];

    /* Components that belong to this group.
    The key is either the type ( “textfield” )
    or for resource fields “component-<key>”. */
    components: Record<string, BuilderComponentInfo>;

    /* Display-order (array of keys from `components`). */
    componentOrder: string[];

    [key: string]: any;
  }

  export interface WebformBuilderOptions {
    /** Override / disable builder groups. */
    builder?: Record<string, Partial<BuilderGroup> | false>;
    /** Form.io “hooks” object. */
    hooks?: Record<string, any>;
    /** Component keys that must be disabled in the builder. */
    disabled?: string[];

    /* Behaviour toggles ------------------------------------------------ */

    skipInit?: boolean;
    display?: string; /* “form” | “wizard” | … */
    sideBarScroll?: boolean;
    sideBarScrollOffset?: number;
    noDefaultSubmitButton?: boolean;
    noNewEdit?: boolean;
    noSource?: boolean;
    resourceTag?: string;
    keyboardBuilder?: boolean;
    design?: boolean;
    showFullJsonSchema?: boolean;

    /* Misc. user provided flags go here. */
    [key: string]: any;
  }

  /* ---- * * Main class * * ---- */

  export default class WebformBuilder extends Component {
    /** * 1. new WebformBuilder(HTMLElement, options) * 2. new WebformBuilder(options) (no DOM element) */

    element?: HTMLElement; // DOM root (optional)

    webform: Webform; // Underlying Form.io form

    options: WebformBuilderOptions;

    builderHeight: number;

    schemas: Record<string, any>;

    repeatablePaths: string[];

    sideBarScroll: boolean;

    sideBarScrollOffset: number;

    dragDropEnabled: boolean;

    builder: Record<string, any>;

    groups: Record<string, BuilderGroup>;

    groupOrder: string[];

    /** * 1. new WebformBuilder(HTMLElement, options) * 2. new WebformBuilder(options) (no DOM element) */
    constructor(
      element?: HTMLElement | WebformBuilderOptions,
      options?: WebformBuilderOptions
    );

    /** Wait until the inner Webform instance is fully initialised. */
    get ready(): Promise<any>;
    set form(f: any);

    get schema(): any; // alias for webform.schema
    get container(): any; // alias for webform.form.components

    // eslint-disable-next-line react/sort-comp
    init(): void;

    clear(): void;

    destroy(deleteFromGlobal?: boolean): void;

    render(): string | Element;

    attach(element: HTMLElement): Promise<any>;

    detach(): void;

    redraw(): Promise<any>;

    allowDrop(): boolean;

    addExistingResourceFields(resources: any[]): void;

    attachTooltip(target: Element | HTMLElement, title: string): any;

    attachComponent(
      element: HTMLElement,
      component: any
    ): HTMLElement | void;

    createForm(options: WebformBuilderOptions): Webform;

    searchFields(search?: string): void;

    orderComponents(
      group: BuilderGroup,
      foundComponents?: BuilderComponentInfo[]
    ): void;

    updateDragAndDrop(): void;

    initDragula(): void;

    getComponentInfo(
      key: string,
      group: string
    ): any | undefined;

    findNamespaceRoot(component: any): any[];
    recurseNamespace(component: any): string | null;

    getComponentsPath(
      component: any,
      parent: any
    ): string;

    onDrop(
      el: HTMLElement,
      target: HTMLElement | null,
      source: HTMLElement,
      sibling: HTMLElement | null
    ): Promise<any>;

    setForm(form: any): Promise<any>;

    updateComponent(
      component: any,
      changed?: any
    ): void;

    removeComponent(
      component: any,
      parent: any,
      original?: any,
      instance?: any
    ): boolean;

    saveComponent(
      component: any,
      parent: any,
      isNew: boolean,
      original?: any
    ): Promise<any>;

    editComponent(
      schema: any,
      parent: any,
      isNew?: boolean,
      isJsonEdit?:boolean,
      original?: any,
      flags?: any
    ): void;

    copyComponent(component: any): void;
    pasteComponent(component: any): void;

    moveComponent(component: any): void;

    addBuilderComponentInfo(
      info: BuilderComponentInfo
    ): BuilderComponentInfo | void;

    addBuilderGroup(name: string, group: BuilderGroup): void;
    updateBuilderGroup(name: string, group: BuilderGroup): void;

    generateKey(info: any): string;

    findRepeatablePaths(): string[];
    highlightInvalidComponents(): void;
  }
}

declare module 'formiojs/Webform';
