import React from 'react';
import { BottomSheet as SpringBottomSheet } from 'react-spring-bottom-sheet';
import { makeStyles } from '@material-ui/core';
import 'react-spring-bottom-sheet/dist/style.css';
import clsx from 'clsx';
import styles from './BottomSheet.styles';

const useStyles = makeStyles(styles, { name: 'BottomSheet' });
type BottomSheetProps = {
  open: boolean,
  onToggleDrawer?: (value: boolean) => void,
  children?: React.ReactNode,
  className?: string,
};

const MAX_EXPANDED_TO_TOP = 72;

const BottomSheet = React.forwardRef<HTMLDivElement, Readonly<BottomSheetProps>>(({
  open, onToggleDrawer, children, className,
}, ref) => {
  const classes = useStyles();

  return (
    <SpringBottomSheet
      open={open}
      onDismiss={() => onToggleDrawer?.(false)}
      snapPoints={({ maxHeight, minHeight }) => {
        const heightHalfOfScreen = maxHeight * 0.5;
        const minHeightScreen = heightHalfOfScreen > minHeight ? minHeight : heightHalfOfScreen;
        return [minHeightScreen, maxHeight - MAX_EXPANDED_TO_TOP];
      }}
      className={clsx(classes.root, className)}
    >
      <div ref={ref}>
        {children}
      </div>
    </SpringBottomSheet>
  );
});

BottomSheet.displayName = 'BottomSheet';

export default BottomSheet;
