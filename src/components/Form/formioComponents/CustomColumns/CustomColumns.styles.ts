import { Theme } from '@material-ui/core';

import { COMPONENT_CLASSES } from '#web-components/components/Form/constants';
import { BREAKPOINTS } from '#web-components/types/theme';
import { getGridOffsetClassName } from '#web-components/utils/common';

const columnsSelector = `.${COMPONENT_CLASSES.columns}`;

function getOffsets(breakpoint: BREAKPOINTS) {
  return {
    [`& .${getGridOffsetClassName(breakpoint, 0)}`]: {
      marginLeft: 0,
    },
    [`& .${getGridOffsetClassName(breakpoint, 1)}`]: {
      marginLeft: '8.33%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 2)}`]: {
      marginLeft: '16.66%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 3)}`]: {
      marginLeft: '25%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 4)}`]: {
      marginLeft: '33.33%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 5)}`]: {
      marginLeft: '41.66%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 6)}`]: {
      marginLeft: '50%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 7)}`]: {
      marginLeft: '58.33%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 8)}`]: {
      marginLeft: '66.66%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 9)}`]: {
      marginLeft: '75%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 10)}`]: {
      marginLeft: '83.33%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 11)}`]: {
      marginLeft: '91.66%',
    },
    [`& .${getGridOffsetClassName(breakpoint, 12)}`]: {
      marginLeft: '100%',
    },
  };
}

export const createColumnsStyles = ({ spacing, breakpoints }: Theme) => ({
  [columnsSelector]: {
    '&.formio-component': {
      display: 'flex',
      flexWrap: 'wrap',
      marginLeft: `-${spacing(2)}px`,
      marginRight: `-${spacing(2)}px`,
      '& > [class^="col-"]': {
        paddingLeft: spacing(2),
        paddingRight: spacing(2),
      },
    },
    [breakpoints.only(BREAKPOINTS.MOBILE)]: {
      ...getOffsets(BREAKPOINTS.MOBILE),
    },
    [breakpoints.only(BREAKPOINTS.TABLET_S)]: {
      ...getOffsets(BREAKPOINTS.TABLET_S),
    },
    [breakpoints.only(BREAKPOINTS.TABLET_L)]: {
      ...getOffsets(BREAKPOINTS.TABLET_L),
    },
    [breakpoints.only(BREAKPOINTS.DESKTOP_S)]: {
      ...getOffsets(BREAKPOINTS.DESKTOP_S),
    },
  },
});
