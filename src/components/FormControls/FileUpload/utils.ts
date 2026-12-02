import bytes from 'bytes';

const bytesOpts = { unitSeparator: ' ', decimalPlaces: 2 };

export const formatBytes = (n: number): string => bytes(n, bytesOpts);

export const formatMB = (n: number): string => bytes(n, { ...bytesOpts, unit: 'MB' });

export const parseFileSize = (size: string): number => {
  const result = bytes.parse(size);
  if (result === null) throw new Error(`Invalid file size format: "${size}"`);
  return result;
};
