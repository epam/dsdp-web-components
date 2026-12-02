import Typography from '#web-components/components/Typography';
import {
  PaperclipIcon, TrashIcon, WarningCircleIcon, XIcon,
} from '@phosphor-icons/react';
import { formatMB } from '#web-components/components/FormControls/FileUpload/utils';
import React, { FC } from 'react';
import { UploadedFile } from '#web-components/components/FormControls/FileUpload';
import { TranslationRef } from '#web-components/components/FormControls/FileUpload/types';
import {
  useStyles,
} from '#web-components/components/FormControls/FileUpload/components/UploadedFileItem/UploadedFileItem.styles';
import { Box } from '@material-ui/core';

type UploadedFileItemProps = {
  file: UploadedFile,
  removeFile: (id: string) => void,
  t: (key?: string, options?: Record<string, unknown>) => string,
};

const MAX_FILE_NAME_LENGTH = 160;

const getErrorText = (t: UploadedFileItemProps['t'], error?: TranslationRef): string => {
  if (!error?.key) return t('fileUpload.uploadFailed');
  return t(error.key, error.params);
};

const UploadedFileItem: FC<UploadedFileItemProps> = ({ t, file, removeFile }) => {
  const classes = useStyles();
  const displayName = file.name.length > MAX_FILE_NAME_LENGTH
    ? `${file.name.slice(0, MAX_FILE_NAME_LENGTH)}...`
    : file.name;

  return (
    <Box className={classes.fileItem}>
      <Box className={classes.fileIconBlock}>
        {file.previewUrl ? (
          <img src={file.previewUrl} className={classes.previewImage} alt={file.name} />
        ) : (
          <PaperclipIcon size={24} className={classes.fileIcon} aria-hidden="true" />
        )}
      </Box>
      <Box className={classes.fileInfo}>
        <Typography variant="textRegular" className={classes.fileName} title={file.name}>{displayName}</Typography>

        {file.status === 'pending' && (
          <Typography variant="textSmallCompact" className={classes.fileSize}>
            {t('fileUpload.queued')}
          </Typography>
        )}

        {file.status === 'uploading' && (
          <Box className={classes.progressWrapper}>
            <div
              className={classes.progressTrack}
              role="progressbar"
              aria-valuenow={file.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={classes.progressFill}
                style={{ width: `${file.progress}%` }}
              />
            </div>
          </Box>
        )}

        {file.status === 'error' && (
          <Typography variant="textTinyCompact" className={classes.fileError}>
            <WarningCircleIcon size={16} className={classes.fileErrorIcon} aria-hidden="true" />
            {getErrorText(t, file.error)}
          </Typography>
        )}

        {file.status === 'done' && (
          <Typography variant="textSmallCompact" className={classes.fileSize}>
            {formatMB(file.size)}
          </Typography>
        )}
      </Box>

      <Box className={classes.fileActions}>
        <button
          type="button"
          onClick={() => removeFile(file.id)}
          className={classes.removeButton}
          aria-label={t('fileUpload.removeFileAriaLabel', { name: file.name })}
        >
          { file.status === 'done' ? (
            <TrashIcon size={24} className={classes.deleteIcon} aria-hidden="true" />
          ) : (
            <XIcon size={24} className={classes.deleteIcon} aria-hidden="true" />
          ) }
        </button>
      </Box>
    </Box>

  );
};

export default UploadedFileItem;
