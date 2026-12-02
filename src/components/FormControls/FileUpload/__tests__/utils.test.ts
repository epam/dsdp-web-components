import { describe, it, expect } from 'vitest';
import { formatBytes, parseFileSize } from '../utils';

describe('formatBytes', () => {
  it('formats bytes', () => {
    expect(formatBytes(1024)).toBe('1 KB');
  });

  it('formats megabytes', () => {
    expect(formatBytes(1048576)).toBe('1 MB');
  });

  it('formats zero', () => {
    expect(formatBytes(0)).toBe('0 B');
  });

  it('formats fractional sizes with one decimal place', () => {
    expect(formatBytes(1536)).toBe('1.5 KB');
  });
});

describe('parseFileSize', () => {
  it('parses megabyte string', () => {
    expect(parseFileSize('20MB')).toBe(20971520);
  });

  it('parses kilobyte string', () => {
    expect(parseFileSize('512KB')).toBe(524288);
  });

  it('parses byte string', () => {
    expect(parseFileSize('1024B')).toBe(1024);
  });

  it('parses gigabyte string', () => {
    expect(parseFileSize('1GB')).toBe(1073741824);
  });

  it('throws on invalid format', () => {
    expect(() => parseFileSize('invalid')).toThrow('Invalid file size format: "invalid"');
  });
});