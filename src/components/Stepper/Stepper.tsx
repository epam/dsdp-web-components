import React from 'react';
import {
  makeStyles, Stepper as MuiStepper, Step, StepLabel, StepContent, Box, StepConnector,
} from '@material-ui/core';
import type { StepIconProps } from '@material-ui/core/StepIcon';
import styles from './Stepper.styles';
import Typography from '../Typography';

const useStyles = makeStyles(styles, { name: 'Stepper' });

export type StepType = {
  label: string,
  content: React.ReactNode,
};

type Orientation = 'vertical' | 'horizontal';

export interface StepperProps {
  steps: StepType[];
  activeStep: number;
  dataXpath?: string;
  orientation?: Orientation;
  customStepIcon?: React.ComponentType<StepIconProps>;
}

function CustomStepIcon(props: Readonly<StepIconProps>) {
  const { icon } = props;
  const classes = useStyles();
  const iconLabel = typeof icon === 'string' || typeof icon === 'number' ? `0${icon}` : icon;
  return (
    <Box
      className={classes.stepIconBox}
    >
      <Typography component="span" variant="accentBigCompact" className={classes.stepIconText}>
        {iconLabel}
      </Typography>
    </Box>
  );
}

function Stepper(props: Readonly<StepperProps>) {
  const {
    steps, activeStep, dataXpath, orientation = 'vertical', customStepIcon = CustomStepIcon,
  } = props;
  const classes = useStyles();

  return (
    <Box className={classes.root} data-xpath={dataXpath}>
      <MuiStepper
        alternativeLabel
        connector={(
          <StepConnector
            classes={{
              line: classes.connectorLine,
            }}
          />
        )}
        component={Box}
        activeStep={activeStep}
        orientation={orientation}
        classes={{ root: classes.stepperRoot }}
      >
        {steps.map((step: StepType) => (
          <Step key={`0${step.label}`} expanded classes={{ root: classes.stepRoot }}>
            <StepLabel
              StepIconComponent={customStepIcon}
              classes={{
                root: classes.stepLabelRoot,
                alternativeLabel: classes.stepLabelAlternativeLabel,
                label: classes.stepLabelLabel,
              }}
            >
              {step.label}
            </StepLabel>
            <StepContent
              classes={{ root: classes.stepContentRoot }}
              TransitionProps={{ classes: { wrapperInner: classes.collapseWrapperInner } }}
            >
              {step.content}
            </StepContent>
          </Step>
        ))}
      </MuiStepper>
    </Box>
  );
}

export default Stepper;
