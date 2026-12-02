export interface TranslationRef {
  key: string;
  params?: Record<string, unknown>;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'pending' | 'uploading' | 'done' | 'error';
  progress: number;
  error?: TranslationRef;
  previewUrl?: string;
}
