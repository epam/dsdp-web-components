import type { Formio } from '#web-components/exports/formio';

export type FormI18n = {
  t: (key?: string, options?: Record<string, string>) => string;
  bundle: Record<string, Record<string, string>>;
  language: string,
};

export type FormInstance = Formio & {
  checkValidity(data: never, dirty?: boolean, row?: number, silentCheck?: boolean): boolean;
  submit(): Promise<{ data: Record<string, unknown> }>;
  data: never;
  pristine: boolean;
  setPristine(pristine: boolean): void;
};
