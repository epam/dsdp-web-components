import { makeStyles, Theme } from '@material-ui/core';

export const useStyles = makeStyles(({
  spacing, colors, borders,
}: Theme) => ({
  dropAreaIcon: {
    color: colors.text.highlight,
  },
  dropArea: {
    display: 'flex',
    cursor: 'pointer',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing(1),
    borderRadius: borders.radius2,
    border: `2px dashed ${colors.inputs.fileUpload.dropArea.enabled.border}`,
    padding: `${spacing(7)}px ${spacing(4)}px`,
    textAlign: 'center' as const,
    transition: 'border-color 150ms, background-color 150ms',
    outline: 'none',
    '&:hover': {
      borderColor: colors.icon.accentBright,
      backgroundColor: colors.base.blueTransparent200,
    },
    '&:focus-visible': {
      outline: `2px solid ${colors.inputs.inputField.focused.stroke}`,
      outlineOffset: -2,
    },
  },
  dropAreaDragging: {
    borderColor: colors.inputs.fileUpload.dropArea.hovered.border,
    backgroundColor: colors.layout.backgroundTertiary,
  },
  dropAreaDisabled: {
    cursor: 'not-allowed',
    opacity: 0.5,
    pointerEvents: 'none' as const,
  },
  dropAreaText: {
    fontWeight: 400,
  },
  dropAreaLink: {
    color: colors.text.accentBright,
    textDecoration: 'underline',
    textUnderlineOffset: 2,
  },
  uploadFileIcon: {
    color: colors.icon.accentBright,
    marginRight: spacing(2),
  },
}));
