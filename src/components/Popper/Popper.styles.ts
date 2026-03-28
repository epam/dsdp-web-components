import { Theme, createStyles } from '@material-ui/core';
import zIndex from '@material-ui/core/styles/zIndex';

import type { PopperProps } from '#web-components/types/popper';

const styles = ({ borders, shadow }: Theme) => createStyles({
  paper: {
    boxShadow: shadow.dropShadow400,
    borderRadius: borders.radius1,
  },
  root: {
    zIndex: (props: PopperProps) => props.zIndex || zIndex.tooltip,
  },
});

export default styles;
