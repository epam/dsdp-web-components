import React, { MouseEvent } from 'react';
import clsx from 'clsx';
import { Box, makeStyles } from '@material-ui/core';
import ArrowForwardIcon from '@material-ui/icons/ArrowForward';
import EmojiIcon from '#web-components/components/Icons/EmojiIcon';
import Typography from '#web-components/components/Typography';
import styles from './ServiceCard.styles';

export type ServiceCardProps = {
  children: React.ReactNode,
  disabled?: boolean,
  variant: 'default' | 'compact',
  className?: string,
  onClick: () => void,
  actions?: React.ReactNode,
  'data-xpath'?: string;
  description?: string;
};

const useStyles = makeStyles(styles, { name: 'ServiceCard' });

const ACTIONS_CARD = 'service-card-actions';
const DIALOG = 'MuiDialog-container';

export default function ServiceCard({
  children,
  disabled,
  variant = 'default',
  className,
  onClick,
  actions,
  'data-xpath': dataXpath,
  description,
}: ServiceCardProps) {
  const classes = useStyles({ disabled, variant, description });
  const onClickHandler = (event: MouseEvent) => {
    let currentElement = event.target as Element;

    while (currentElement.parentNode) {
      const classList = Array.from(currentElement?.classList);
      if (classList.includes(ACTIONS_CARD) || classList.includes(DIALOG)) {
        return false;
      }
      currentElement = currentElement.parentNode as Element;
    }
    return onClick();
  };

  return (
    <Box className={clsx(classes.root, className)} onClick={onClickHandler}>
      <Box className={classes.icon}>
        <EmojiIcon size={24} variant="accentXL">{variant === 'default' ? '📁' : '📝'}</EmojiIcon>
      </Box>
      <Box>
        <Typography
          variant={variant === 'default' ? 'h4' : 'h6'}
          className={classes.name}
          data-xpath={dataXpath}
        >
          {children}
        </Typography>
        {description && (
          <Typography variant="textTiny" className={classes.description}>
            {description}
          </Typography>
        )}
      </Box>
      {
        actions
          ? <Box className={clsx([classes.actions, ACTIONS_CARD])}>{actions}</Box>
          : (
            <ArrowForwardIcon
              width={36}
              height={36}
              fontSize="large"
              className={clsx(classes.actions, classes.endIcon, 'serviceCardArrowForward')}
            />
          )
      }
    </Box>
  );
}
