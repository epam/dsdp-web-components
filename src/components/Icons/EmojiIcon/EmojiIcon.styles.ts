import { Theme, createStyles } from '@material-ui/core';
import { sanitizeCSSSize } from '#web-components/utils/common';

export type StyleProps = {
  size: string | number;
};

const styles = ({ typography, breakpoints }: Theme) => createStyles({
  root: {
    width: ({ size }: StyleProps) => sanitizeCSSSize(size),
    height: ({ size }: StyleProps) => sanitizeCSSSize(size),
    lineHeight: ({ size }: StyleProps) => sanitizeCSSSize(size),
    fontSize: ({ size }: StyleProps) => sanitizeCSSSize(size),
    textAlign: 'center',
    display: 'inline-block',
  },
  h1: {
    '&&': {
      ...typography.h1,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH1,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h2: {
    '&&': {
      ...typography.h2,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH2,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h3: {
    '&&': {
      ...typography.h3,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH3,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h4: {
    '&&': {
      ...typography.h4,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH4,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h5: {
    '&&': {
      ...typography.h5,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH5,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h6: {
    '&&': {
      ...typography.h6,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH6,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  h7: {
    '&&': {
      ...typography.h7,
      [breakpoints.down('tabletL')]: {
        ...typography.mobileH7,
      },
      width: 'auto',
      height: 'auto',
    },
  },
  textBig: typography.textBig,
  textBigCompact: typography.textBigCompact,
  textRegular: typography.textRegular,
  textRegularCompact: typography.textRegularCompact,
  textSmall: typography.textSmall,
  textSmallCompact: typography.textSmallCompact,
  textTiny: typography.textTiny,
  textTinyCompact: typography.textTinyCompact,
  accentBig: typography.accentBig,
  accentXL: {
    '&&': {
      ...typography.accentXL,
      width: 'auto',
      height: 'auto',
    },
  },
  accentBigCompact: typography.accentBigCompact,
  accentRegular: typography.accentRegular,
  accentRegularCompact: typography.accentRegularCompact,
  accentSmall: typography.accentSmall,
  accentSmallCompact: typography.accentSmallCompact,
  accentTiny: typography.accentTiny,
  accentTinyCompact: typography.accentTinyCompact,
});

export default styles;
