import { createStyles, Theme } from '@material-ui/core';

const styles = ({
  typography, breakpoints, colors, spacing,
}: Theme) => createStyles({
  root: ({ color }: { color?: keyof Theme['colors']['text'] }) => ({
    color: color ? colors.text[color] : undefined,
  }),
  h1: {
    ...typography.h1,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH1,
    },
  },
  h2: {
    ...typography.h2,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH2,
    },
  },
  h3: {
    ...typography.h3,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH3,
    },
  },
  h4: {
    ...typography.h4,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH4,
    },
  },
  h5: {
    ...typography.h5,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH5,
    },
  },
  h6: {
    ...typography.h6,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH6,
    },
  },
  h7: {
    ...typography.h7,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH7,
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
  accentXL: typography.accentXL,
  accentXLBold: typography.accentXLBold,
  accentBigCompact: typography.accentBigCompact,
  accentRegular: typography.accentRegular,
  accentRegularCompact: typography.accentRegularCompact,
  accentSmall: typography.accentSmall,
  accentSmallCompact: typography.accentSmallCompact,
  accentTiny: typography.accentTiny,
  accentTinyCompact: typography.accentTinyCompact,
  h1Landing: typography.h1Landing,
  h3Landing: typography.h3Landing,
  h4Landing: typography.h4Landing,
  h2Landing: {
    ...typography.h2Landing,
    [breakpoints.down('tabletL')]: {
      ...typography.mobileH2Landing,
    },
  },
  halfOpacity: {
    opacity: 0.5,
  },
  mb1: {
    marginBottom: spacing(1),
  },
});

export default styles;
