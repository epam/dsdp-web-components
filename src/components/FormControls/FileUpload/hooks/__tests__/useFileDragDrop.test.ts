import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { renderHook, act } from '@testing-library/react-hooks';
import { useFileDragDrop } from '../useFileDragDrop';

describe('useFileDragDrop', () => {
  let handleFiles: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    handleFiles = vi.fn();
  });

  it('initializes with isDragging=false', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    expect(result.current.isDragging).toBe(false);
  });

  it('provides inputRef', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    expect(result.current.inputRef).toBeDefined();
  });

  it('sets isDragging=true on dragOver', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const event = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.onDragOver(event);
    });
    expect(result.current.isDragging).toBe(true);
    expect(event.preventDefault).toHaveBeenCalled();
  });

  it('sets isDragging=false on dragLeave', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const overEvent = { preventDefault: vi.fn() } as any;
    const leaveEvent = { preventDefault: vi.fn() } as any;
    act(() => {
      result.current.onDragOver(overEvent);
    });
    act(() => {
      result.current.onDragLeave(leaveEvent);
    });
    expect(result.current.isDragging).toBe(false);
    expect(leaveEvent.preventDefault).toHaveBeenCalled();
  });

  it('calls handleFiles and sets isDragging=false on drop', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const files = {} as FileList;
    const dropEvent = {
      preventDefault: vi.fn(),
      dataTransfer: { files },
    } as any;
    act(() => {
      result.current.onDrop(dropEvent);
    });
    expect(dropEvent.preventDefault).toHaveBeenCalled();
    expect(result.current.isDragging).toBe(false);
    expect(handleFiles).toHaveBeenCalledWith(files);
  });

  it('calls handleFiles with files on input change and clears value', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const files = {} as FileList;
    const changeEvent = { target: { files, value: 'some-file.pdf' } } as any;
    act(() => {
      result.current.onInputChange(changeEvent);
    });
    expect(handleFiles).toHaveBeenCalledWith(files);
    expect(changeEvent.target.value).toBe('');
  });

  it('triggers input click on onClick', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const clickMock = vi.fn();
    Object.defineProperty(result.current.inputRef, 'current', {
      value: { click: clickMock },
      writable: true,
    });
    act(() => {
      result.current.onClick();
    });
    expect(clickMock).toHaveBeenCalled();
  });

  it('does not throw when inputRef.current is null on onClick', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    expect(() => {
      act(() => {
        result.current.onClick();
      });
    }).not.toThrow();
  });

  it('triggers input click on Enter keydown', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const clickMock = vi.fn();
    Object.defineProperty(result.current.inputRef, 'current', {
      value: { click: clickMock },
      writable: true,
    });
    const enterEvent = { key: 'Enter', preventDefault: vi.fn() } as any;
    act(() => {
      result.current.onKeyDown(enterEvent);
    });
    expect(enterEvent.preventDefault).toHaveBeenCalled();
    expect(clickMock).toHaveBeenCalled();
  });

  it('triggers input click on Space keydown', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const clickMock = vi.fn();
    Object.defineProperty(result.current.inputRef, 'current', {
      value: { click: clickMock },
      writable: true,
    });
    const spaceEvent = { key: ' ', preventDefault: vi.fn() } as any;
    act(() => {
      result.current.onKeyDown(spaceEvent);
    });
    expect(spaceEvent.preventDefault).toHaveBeenCalled();
    expect(clickMock).toHaveBeenCalled();
  });

  it('does not trigger click on other key', () => {
    const { result } = renderHook(() => useFileDragDrop({ handleFiles }));
    const clickMock = vi.fn();
    Object.defineProperty(result.current.inputRef, 'current', {
      value: { click: clickMock },
      writable: true,
    });
    const tabEvent = { key: 'Tab', preventDefault: vi.fn() } as any;
    act(() => {
      result.current.onKeyDown(tabEvent);
    });
    expect(tabEvent.preventDefault).not.toHaveBeenCalled();
    expect(clickMock).not.toHaveBeenCalled();
  });
});