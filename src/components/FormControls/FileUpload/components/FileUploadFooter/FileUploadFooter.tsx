import Typography from '#web-components/components/Typography';
import { InfoIcon, WarningCircleIcon } from '@phosphor-icons/react';
import React, { FC } from 'react';
import {
  useStyles,
} from './FileUploadFooter.styles';

type FileUploadFooterProps = {
  t: (key?: string, options?: Record<string, unknown>) => string
  hintText?: string;
  displayedError: string | null;
  maxFiles?: number;
  maxTotalSize?: string;
};

const FileUploadFooter: FC<FileUploadFooterProps> = ({
  t, maxFiles, maxTotalSize, displayedError, hintText,
}) => {
  const classes = useStyles();
  return (
    <div className={classes.footer}>
      {hintText && (
        <Typography variant="textSmall" className={classes.hint}>
          <InfoIcon className={classes.hintIcon} size={18} aria-hidden="true" />
          {t(hintText, { maxFiles, maxTotalSize })}
        </Typography>
      )}
      {displayedError && (
      <Typography variant="textSmall" className={classes.error}>
        <WarningCircleIcon className={classes.errorIcon} size={18} />
        {displayedError}
      </Typography>
      )}
    </div>
  );
};

export default FileUploadFooter;
