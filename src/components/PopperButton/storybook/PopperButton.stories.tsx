import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import { ButtonVariants } from '#web-components/components/Button';
import PopperButton from '#web-components/components/PopperButton';
import Typography from '#web-components/components/Typography';
import { DEFAULT_TIMEOUT } from '#web-components/components/Popper/Popper';
import MenuIcon from '#web-components/components/Icons/MenuIcon';
import { PopperButtonProps, ButtonType } from '#web-components/types/popper';

export default {
  title: 'Components/Popper/PopperButton',
  component: PopperButton,
  argTypes: {
    timeout: {
      defaultValue: DEFAULT_TIMEOUT,
    },
  },
} as Meta;

const useStyles = makeStyles((theme: Theme) => createStyles({
  paper: {
    padding: theme.spacing(1),
  },
}));

function PopperButtonExample(args: PopperButtonProps) {
  const classes = useStyles();

  return (
    <PopperButton
      {...args}
      buttonProps={{
        children: <Typography>Toggle Popper</Typography>,
        variant: ButtonVariants.text,
      }}
    >
      <div className={classes.paper}>The content of the Popper.</div>
    </PopperButton>
  );
}

function PopperIconButtonExample(args: PopperButtonProps) {
  const classes = useStyles();

  return (
    <PopperButton
      {...args}
      buttonType={ButtonType.icon}
      buttonProps={{
        children: <MenuIcon />,
      }}
    >
      <div className={classes.paper}>The content of the Popper.</div>
    </PopperButton>
  );
}

const PopperButtonTemplate: StoryFn<PopperButtonProps> = (args) => (
  <PopperButtonExample {...args} />
);

const PopperIconButtonTemplate: StoryFn<PopperButtonProps> = (args) => (
  <PopperIconButtonExample {...args} />
);

export const WithButton = PopperButtonTemplate.bind({});
export const WithIconButton = PopperIconButtonTemplate.bind({});
