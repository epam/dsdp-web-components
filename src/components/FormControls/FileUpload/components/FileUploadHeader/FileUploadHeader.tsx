import Typography from '#web-components/components/Typography';
import React, { FC } from 'react';
import { Tooltip } from '#web-components/index';
import { QuestionIcon } from '@phosphor-icons/react';
import { useStyles } from './FileUploadHeader.styles';

type FileUploadHeaderProps = {
  t: (key?: string, options?: Record<string, unknown>) => string
  title: string;
  allowedFileExtensions: string[];
  maxFiles?: number;
  maxTotalSize?: string;
};

const FileUploadHeader: FC<FileUploadHeaderProps> = ({
  t, title, allowedFileExtensions, maxFiles, maxTotalSize,
}) => {
  const classes = useStyles();
  return (
    <header className={classes.header}>
      <Typography variant="h4" className={classes.title}>{t(title)}</Typography>
      <span className={classes.helpIconWrapper}>
        {allowedFileExtensions.length > 0 ? (
          <Tooltip
            title={t('fileUpload.restrictionsTooltip', {
              maxFiles,
              maxTotalSize,
              extensions: allowedFileExtensions.join(', '),
            })}
          >
            <QuestionIcon size={18} className={classes.helpIcon} />
          </Tooltip>
        ) : (
          <QuestionIcon size={18} className={classes.helpIcon} aria-hidden="true" />
        )}
      </span>
    </header>
  );
};

export default FileUploadHeader;
