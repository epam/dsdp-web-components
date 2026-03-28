import React from 'react';

import { CellComponentProps } from '#web-components/types/table';
import { textFormatter } from '#web-components/components/Table/utils/formatters';
import Typography from '#web-components/components/Typography';

export default function TextCell(props: CellComponentProps) {
  const {
    columnDefinition: { property, formatter = textFormatter },
    item,
  } = props;

  return (
    <Typography variant="textBig">
      {formatter(item, property)}
    </Typography>
  );
}
