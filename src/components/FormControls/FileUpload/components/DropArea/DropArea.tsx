import clsx from 'clsx';
import { UploadSimpleIcon } from '@phosphor-icons/react';
import Typography from '#web-components/components/Typography';
import { Box, useMediaQuery, useTheme } from '@material-ui/core';
import React, { FC, useId } from 'react';
import { useFileDragDrop } from '#web-components/components/FormControls/FileUpload/hooks/useFileDragDrop';
import { useStyles } from '#web-components/components/FormControls/FileUpload/components/DropArea/DropArea.styles';
import Button, { ButtonVariants } from '#web-components/components/Button';

type DropAreaProps = {
  t: (key?: string, options?: Record<string, unknown>) => string
  multiple: boolean;
  accept: string;
  handleFiles: (files: FileList | null) => void;
  disabled?: boolean;
};

const DropArea: FC<DropAreaProps> = ({
  t, multiple, accept, handleFiles, disabled,
}) => {
  const classes = useStyles();
  const inputId = useId();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('tabletL'));

  const {
    inputRef,
    onInputChange,
    onClick,
    isDragging,
    onDragOver,
    onDragLeave,
    onKeyDown,
    onDrop,
  } = useFileDragDrop({
    handleFiles: (fl) => handleFiles(fl),
    disabled,
  });

  if (isMobile) {
    return (
      <>
        <Button variant={ButtonVariants.secondary} onClick={onClick} size="large" disabled={disabled}>
          <UploadSimpleIcon size={24} className={classes.uploadFileIcon} aria-hidden="true" />
          <Typography variant="accentRegular" component="span">
            {t('fileUpload.uploadFiles')}
          </Typography>
        </Button>

        <input
          id={inputId}
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={accept || undefined}
          onChange={onInputChange}
          style={{ display: 'none' }}
        />
      </>
    );
  }

  return (
    <Box
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      aria-label={t('fileUpload.dropAreaAriaLabel')}
      className={clsx(
        classes.dropArea,
        { [classes.dropAreaDragging]: isDragging, [classes.dropAreaDisabled]: disabled },
      )}
    >
      <UploadSimpleIcon size={54} className={classes.dropAreaIcon} aria-hidden="true" />

      <Typography variant="textRegular" className={classes.dropAreaText}>{t('fileUpload.dropAreaText')}{' '}
        <Typography component="span" className={classes.dropAreaLink}>
          {t('fileUpload.dropAreaLink')}
        </Typography>
      </Typography>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={accept || undefined}
        onChange={onInputChange}
        style={{ display: 'none' }}
      />
    </Box>
  );
};

export default DropArea;
