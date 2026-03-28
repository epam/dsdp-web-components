import { Theme, useMediaQuery } from '@material-ui/core';
import React from 'react';
import { BREAKPOINTS } from '#web-components/types/theme';

export interface WithMediaQueryProps {
  isLessThanTabletL: boolean;
  isLessThanTabletS: boolean;
}

const withMediaQuery = <P extends WithMediaQueryProps>(
  Component: React.ComponentType<P>) => {
  const WithMediaQuery = (props: Omit<P, keyof WithMediaQueryProps>) => {
    const isLessThanTabletL = useMediaQuery(
      (theme: Theme) => theme.breakpoints.down(BREAKPOINTS.TABLET_L),
      { defaultMatches: true },
    );

    const isLessThanTabletS = useMediaQuery(
      (theme: Theme) => theme.breakpoints.down(BREAKPOINTS.TABLET_S),
      { defaultMatches: true },
    );

    return <Component {...props as P} isLessThanTabletL={isLessThanTabletL} isLessThanTabletS={isLessThanTabletS} />;
  };
  WithMediaQuery.displayName = `WithMediaQuery(${Component.displayName || Component.name || 'Component'})`;
  return WithMediaQuery;
};
export default withMediaQuery;
