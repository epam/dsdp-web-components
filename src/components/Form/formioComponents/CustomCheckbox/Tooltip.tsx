import React from 'react';
import {
  StyleRules, Theme, withStyles, makeStyles,
} from '@material-ui/core/styles';
import MuiTooltip from '@material-ui/core/Tooltip';
import QuestionIcon from '#web-components/components/Icons/QuestionIcon';

const CustomTooltip = withStyles((theme: Theme) => ({
  popper: {
    top: `-${theme.spacing(1)}px !important`,
  },
  tooltip: {
    ...theme.typography.textSmall,
    backgroundColor: theme.colors.base.black,
    color: theme.colors.base.white,
  },
  tooltipPlacementRight: {
    margin: `0px ${theme.spacing(1)}px`,
  },
}) as StyleRules)(MuiTooltip);

const useStyles = makeStyles((theme: Theme) => ({
  popper: {
    cursor: 'default',
    marginLeft: theme.spacing(0.5),
    marginRight: theme.spacing(0.5) + 2,
  },
}));

export default function Tooltip({ title }: { title?: string }) {
  const classes = useStyles();
  if (!title) {
    return null;
  }
  return (
    <CustomTooltip interactive title={title} placement="right-start" enterDelay={0}>
      <span className={classes.popper}><QuestionIcon /></span>
    </CustomTooltip>
  );
}
