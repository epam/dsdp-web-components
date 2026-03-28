import React, { useRef, useState, useCallback } from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import Popper, { DEFAULT_TIMEOUT } from '#web-components/components/Popper/Popper';
import Button, { ButtonVariants } from '#web-components/components/Button';
import { PopperProps } from '#web-components/types/popper';

export default {
  title: 'Components/Popper',
  component: Popper,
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

function PopperExample(args: PopperProps) {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const handleCLick = useCallback(() => {
    setOpen((prevState) => !prevState);
  }, []);

  return (
    <>
      <Button variant={ButtonVariants.text} onClick={handleCLick} ref={ref}>Toggle Popper</Button>
      <Popper {...args} open={open} onClose={setOpen} anchorEl={ref}>
        <div className={classes.paper}>The content of the Popper.</div>
      </Popper>
    </>
  );
}

const PopperTemplate: StoryFn<PopperProps> = (args) => (
  <PopperExample {...args} />
);

export const Default = PopperTemplate.bind({});
