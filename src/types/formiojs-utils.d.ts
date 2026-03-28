/* eslint-disable @typescript-eslint/no-explicit-any */
declare module 'formiojs/utils/utils' {
  export function eachComponent<T = unknown>(
    components: Array<T>,
    fn: (component: T, path: string, components: Array<T>) => void,
    includeAll?: boolean,
    path?: string,
    parent?: T,
  ): void;
  export function uniqueName< C extends Record<string, unknown> = Record<string, unknown> >(
    name: string,
    template?: string,
    evalContext?: C
  ): string;
}

declare module 'formiojs/utils/builder';

declare module 'formiojs/providers/processor/fileProcessor' {
  /** * Static configuration passed when the processor is created. */
  export interface FileProcessorConfig<ProcessorOpts = Record<string, any>> {
    /** Endpoint that transforms / scans the uploaded file. */
    url: string;
    /** Extra options sent as `processorOptions` in the request body. */
    options?: ProcessorOpts;
  }

  /** * The function that actually uploads a single file. */
  export type FileProcessor<CallOpts = Record<string, any>> = (
    file: File,
    options?: CallOpts
  ) => Promise<File>;

  /** *
   * Builds a file-processor that is bound to a Form.io instance * (only needs `getToken(): string | undefined`)
   * and to its static config.
   */
  export default function fileProcessor< ProcessorOpts = Record<string, any>, CallOpts = Record<string, any> >(
    formio: { getToken(): string | undefined },
    config: FileProcessorConfig<ProcessorOpts>
  ): FileProcessor<CallOpts>;
}
