import { createStyles, Theme } from '@material-ui/core';
import { CSSProperties } from '@material-ui/core/styles/withStyles';

const styles = ({
  typography, breakpoints, colors, spacing,
}: Theme) => {
  // Desktop token that switches to its mobile counterpart on tabletL and below.
  // Themes without the mobile token (e.g. MyGovLight) keep the desktop style unchanged.
  const responsive = (desktop?: CSSProperties, mobile?: CSSProperties): CSSProperties => ({
    ...desktop,
    ...(mobile && { [breakpoints.down('tabletL')]: { ...mobile } }),
  });

  return createStyles({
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
    textExtraBig: responsive(typography.textExtraBig, typography.mobiletextExtraBig),
    textBig: responsive(typography.textBig, typography.mobiletextBig),
    textBigCompact: responsive(typography.textBigCompact, typography.mobiletextBigCompact),
    textRegular: responsive(typography.textRegular, typography.mobiletextRegular),
    textRegularCompact: responsive(typography.textRegularCompact, typography.mobiletextRegularCompact),
    textSmall: responsive(typography.textSmall, typography.mobiletextSmall),
    textSmallCompact: responsive(typography.textSmallCompact, typography.mobiletextSmallCompact),
    textTiny: responsive(typography.textTiny, typography.mobiletextTiny),
    textTinyCompact: responsive(typography.textTinyCompact, typography.mobiletextTinyCompact),
    accentBig: responsive(typography.accentBig, typography.mobileAccentBig),
    accentBigMedium: responsive(typography.accentBigMedium, typography.mobileAccentBigMedium),
    accentXL: typography.accentXL,
    accentXLBold: typography.accentXLBold,
    accentBigCompact: responsive(typography.accentBigCompact, typography.mobileAccentBigCompact),
    accentMedium: responsive(typography.accentMedium, typography.mobileAccentMedium),
    accentMediumCompact: responsive(typography.accentMediumCompact, typography.mobileAccentMediumCompact),
    accentRegular: responsive(typography.accentRegular, typography.mobileAccentRegular),
    accentRegularCompact: responsive(typography.accentRegularCompact, typography.mobileAccentRegularCompact),
    accentSmall: responsive(typography.accentSmall, typography.mobileAccentSmall),
    accentSmallCompact: responsive(typography.accentSmallCompact, typography.mobileAccentSmallCompact),
    accentTiny: typography.accentTiny,
    accentTinyCompact: typography.accentTinyCompact,
    mobiletextBig: { ...typography.mobiletextBig },
    mobiletextBigCompact: { ...typography.mobiletextBigCompact },
    mobiletextRegular: { ...typography.mobiletextRegular },
    mobiletextRegularCompact: { ...typography.mobiletextRegularCompact },
    mobiletextSmall: { ...typography.mobiletextSmall },
    mobiletextSmallCompact: { ...typography.mobiletextSmallCompact },
    mobiletextTiny: { ...typography.mobiletextTiny },
    mobiletextTinyCompact: { ...typography.mobiletextTinyCompact },
    linkBig: responsive(typography.linkBig, typography.mobileLinkBig),
    linkRegular: responsive(typography.linkRegular, typography.mobileLinkRegular),
    linkMedium: responsive(typography.linkMedium, typography.mobileLinkMedium),
    linkSmall: responsive(typography.linkSmall, typography.mobileLinkSmall),
    linkTiny: responsive(typography.linkTiny, typography.mobileLinkTiny),
    mobileLinkBig: { ...typography.mobileLinkBig },
    mobileLinkRegular: { ...typography.mobileLinkRegular },
    mobileLinkMedium: { ...typography.mobileLinkMedium },
    mobileLinkSmall: { ...typography.mobileLinkSmall },
    mobileLinkTiny: { ...typography.mobileLinkTiny },
    mobileH1: typography.mobileH1,
    mobileH2: typography.mobileH2,
    mobileH3: typography.mobileH3,
    mobileH4: typography.mobileH4,
    mobileH5: typography.mobileH5,
    mobileH6: typography.mobileH6,
    mobileH7: typography.mobileH7,
    mobileH1Landing: { ...typography.mobileH1Landing },
    mobileH2Landing: typography.mobileH2Landing,
    mobileH3Landing: { ...typography.mobileH3Landing },
    mobileH4Landing: { ...typography.mobileH4Landing },
    mobileH5Landing: { ...typography.mobileH5Landing },
    h1Landing: responsive(typography.h1Landing, typography.mobileH1Landing),
    h3Landing: responsive(typography.h3Landing, typography.mobileH3Landing),
    h4Landing: responsive(typography.h4Landing, typography.mobileH4Landing),
    h5Landing: responsive(typography.h5Landing, typography.mobileH5Landing),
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
};

export default styles;
