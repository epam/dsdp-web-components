import {
  ChangeEvent,
  type DragEvent, type KeyboardEvent, useCallback, useRef, useState,
} from 'react';

type UseDragDropProps = {
  handleFiles: (files: FileList | null) => void;
  disabled?: boolean;
};

export const useFileDragDrop = ({ handleFiles, disabled }: UseDragDropProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(true);
  };

  const onDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      handleFiles(e.dataTransfer.files);
    },
    [disabled, handleFiles],
  );

  const onClick = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const onInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      handleFiles(e.target.files);
      e.target.value = '';
    },
    [disabled, handleFiles],
  );

  return {
    isDragging, inputRef, onDragOver, onDrop, onClick, onDragLeave, onKeyDown, onInputChange,
  };
};
