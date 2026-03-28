import React from 'react';
import { makeStyles } from '@material-ui/core';
import get from 'lodash/get';
import { type TableProps } from 'components/Table/Table';
import Typography from '#web-components/components/Typography';
import { ListItem } from '#web-components/types/table';
import clsx from 'clsx';
import styles from './MobileCard.styles';

const useStyles = makeStyles(styles, { name: 'MobileCard' });
type MobileCardProps = Pick<TableProps, 'columnDefinitions' | 'getRowClass'> & {
  item: ListItem,
  className?: string;
};
function MobileCard({ columnDefinitions, item, className }: MobileCardProps) {
  const classes = useStyles();

  return (
    <div className={clsx(classes.card, className)}>
      {columnDefinitions.map((columnDefinition) => (
        <div
          key={columnDefinition.property}
          className={clsx(classes.cardContent, columnDefinition.cellClass)}
        >
          {/* cells without property is actions cells. Header for action cells should not be displayed  */}
          {columnDefinition.title && columnDefinition.property && (
          <Typography
            variant="accentTiny"
            className={classes.cardProperty}
          >
            {columnDefinition.title}
          </Typography>
          )}

          {columnDefinition.Component
            ? <columnDefinition.Component columnDefinition={columnDefinition} item={item} />
            : (
              <Typography variant="textBig">
                {get(item, columnDefinition.property, '–')}
              </Typography>
            )}
        </div>
      ))}
    </div>
  );
}

export default MobileCard;
