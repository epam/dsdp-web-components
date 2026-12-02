import { makeStyles, Theme } from '@material-ui/core';

export const useStyles = makeStyles(({
  spacing, colors, borders, breakpoints,
}: Theme) => ({
  fileItem: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing(2),
    padding: spacing(2, 3, 2, 2),
    borderRadius: borders.radius2,
    border: `1px solid ${colors.layout.divider300}`,
    [breakpoints.down('tabletL')]: {
      padding: spacing(2),
    },
  },
  fileIconBlock: {
    width: spacing(10),
    height: spacing(10),
    borderRadius: borders.radius1,
    backgroundColor: colors.base.granite100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    alignSelf: 'flex-start',
    [breakpoints.down('tabletL')]: {
      width: spacing(6),
      height: spacing(6),
    },
  },
  fileIcon: {
    color: colors.icon.accentBright,
  },
  previewImage: {
    display: 'block',
    width: spacing(10),
    height: spacing(10),
    objectFit: 'cover',
    borderRadius: borders.radius1,
    [breakpoints.down('tabletL')]: {
      width: spacing(6),
      height: spacing(6),
    },
  },
  fileInfo: {
    minWidth: 0,
    flex: 1,
  },
  fileName: {
    wordBreak: 'break-all',
    fontWeight: 400,
  },
  fileSize: {
    flexShrink: 0,
    color: colors.text.secondary,
  },
  progressWrapper: {
    marginTop: spacing(1),
    display: 'flex',
    alignItems: 'center',
    gap: spacing(1),
  },
  progressTrack: {
    height: spacing(2),
    flex: 1,
    overflow: 'hidden',
    borderRadius: borders.radius2,
    backgroundColor: colors.base.granite100,
  },
  progressFill: {
    height: '100%',
    borderRadius: borders.radius2,
    backgroundColor: colors.additional.royalBlue200,
    transition: 'width 200ms',
  },
  fileError: {
    marginTop: spacing(1),
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing(1),
    color: colors.inputs.errorMessage.text,
    fontWeight: 400,
    overflowWrap: 'anywhere',
  },
  fileErrorIcon: {
    flexShrink: 0,
  },
  fileActions: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: spacing(1),
  },
  doneIcon: {
    color: colors.text.accentBright,
  },
  removeButton: {
    borderRadius: borders.radiusHalfBlock,
    padding: spacing(1),
    color: colors.text.secondary,
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 150ms, color 150ms',
    '&:hover': {
      backgroundColor: colors.layout.backgroundSecondary,
      color: colors.text.primary,
    },
  },
  deleteIcon: {
    color: colors.icon.accentBright,
  },
}));
