import { createStyles, Theme } from '@material-ui/core';

const styles = (theme: Theme) => createStyles({
  root: {},
  stepperRoot: {},
  stepRoot: {
    '&.MuiStep-alternativeLabel:last-child $stepContentRoot': {
      borderColor: 'transparent',
    },
  },
  stepLabelRoot: {
    '&.MuiStepLabel-alternativeLabel': {
      flexDirection: 'row',
    },

  },
  stepLabelAlternativeLabel: {
    flexDirection: 'row',

  },
  stepLabelLabel: {
    ...theme.typography.accentBig,
    marginLeft: theme.spacing(2),
    marginTop: theme.spacing(2),
    textAlign: 'left',
    color: theme.colors.text.primary,
    // fontWeight: theme.typography.fontFamily, // TODO: why fontWeight is from fontFamily?
    '&.MuiStepLabel-alternativeLabel': {
      textAlign: 'left',
      marginTop: 'inherit',
    },
  },

  // StepContent slots
  stepContentRoot: {
    borderColor: theme.colors.layout.divider300,
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
    marginLeft: theme.spacing(3.5), // stepIconSvg width / 2
    paddingLeft: theme.spacing(6),
    paddingRight: theme.spacing(1),
  },

  // Collapse (Transition inside StepContent)
  collapseWrapperInner: {
    ...theme.typography.textRegularCompact,
    color: theme.colors.text.secondary,
    paddingBottom: theme.spacing(6),
  },

  // CustomStepIcon parts
  stepIconBox: {
    width: theme.spacing(7),
    height: theme.spacing(7),
    border: `1px solid ${theme.colors.layout.divider300}`,
    borderRadius: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIconText: {
    color: theme.palette.primary.main,
  },
  connectorLine: {
    borderColor: 'transparent',
  },
});

export default styles;
