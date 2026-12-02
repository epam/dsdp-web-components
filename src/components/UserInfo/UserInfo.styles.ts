import { createStyles, Theme } from '@material-ui/core';

import { ThemeTypography } from '#web-components/types/theme';
import bg from '../../assets/bg.svg?url';

const styles = ({
  spacing, colors, breakpoints, borders, typography,
}: Theme) => {
  const typo = typography as unknown as ThemeTypography;
  return createStyles({
    root: {
    },
    outer: {
      padding: spacing(4),
      backgroundImage: `url(${bg})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right top',
      backgroundSize: 'cover',
      borderRadius: colors.pageElements.profileCard.corner,
    },
    container: {
      display: 'grid',
      gridTemplateAreas: `
      "avatar"
      "username"
      "dataSection"
      "signSection"
    `,
      gridTemplateColumns: '1fr',
      gap: spacing(4),
      [breakpoints.up('tabletS')]: {
        gridTemplateAreas: `
        "avatar dataSection"
        "avatar dataSection"
        "username signSection"
      `,
        gridTemplateColumns: 'min-content 1fr',
        gridTemplateRows: 'auto 1fr',
      },
      [breakpoints.up('tabletL')]: {
        gridTemplateAreas: `
        "avatar username"
        "avatar dataSection"
        "avatar signSection"`,
        gridTemplateColumns: 'min-content 1fr',
        gridTemplateRows: 'auto 1fr',
      },
    },
    avatar: {
      gridArea: 'avatar',
      textAlign: 'center',
      [breakpoints.up('tabletL')]: {
        textAlign: 'left',
      },
    },
    avatarImage: {
      maxWidth: 144,
      maxHeight: 192,
      objectFit: 'cover' as const,
      borderRadius: borders.radius2,
      display: 'block',
      margin: '0 auto',
      [breakpoints.up('tabletL')]: {
        maxWidth: 162,
        maxHeight: 216,
        margin: 0,
      },
    },
    username: {
      gridArea: 'username',
      textAlign: 'center',
      [breakpoints.up('tabletL')]: {
        textAlign: 'left',
      },
    },
    dataSection: {
      gridArea: 'dataSection',
    },
    signSection: {
      gridArea: 'signSection',
    },
    title: {
      margin: spacing(5, 0),
    },
    name: {
      color: colors.pageElements.profileCard.username,
      textTransform: 'uppercase',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gridTemplateAreas: '"personalId organizationId" "org org" "position position"',
      [breakpoints.up('tabletL')]: {
        gridTemplateAreas: '"personalId org" "organizationId position"',
      },
    },
    itemContainer: {
      '&:nth-child(1)': {
        gridArea: 'personalId',
        paddingBottom: spacing(4),
        borderBottom: `1px solid ${colors.layout.divider300}`,
      },
      '&:nth-child(2)': { gridArea: 'org', paddingTop: spacing(4) },
      '&:nth-child(3)': {
        gridArea: 'organizationId',
        paddingBottom: spacing(4),
        borderBottom: `1px solid ${colors.layout.divider300}`,
      },
      '&:nth-child(4)': { gridArea: 'position', paddingTop: spacing(4) },
      [breakpoints.up('tabletL')]: {
        '&:nth-child(1)': {
          paddingBottom: 0,
          borderBottom: 'none',
          borderRight: `1px solid ${colors.layout.divider300}`,
          paddingRight: spacing(4),
        },
        '&:nth-child(2)': { paddingTop: 0, paddingLeft: spacing(4) },
        '&:nth-child(3)': {
          paddingBottom: 0,
          borderBottom: 'none',
          paddingTop: spacing(4),
          borderRight: `1px solid ${colors.layout.divider300}`,
          paddingRight: spacing(4),
        },
        '&:nth-child(4)': { paddingTop: spacing(4), paddingLeft: spacing(4) },
      },
    },
    gridContainerNp: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      [breakpoints.up('tabletS')]: {
        gridTemplateColumns: '1fr 1fr',
      },
    },
    itemContainerNp: {
      '&:nth-child(1)': {
        paddingBottom: spacing(4),
        borderBottom: `1px solid ${colors.layout.divider300}`,
      },
      '&:nth-child(2)': {
        paddingTop: spacing(4),
      },
      [breakpoints.up('tabletS')]: {
        '&:nth-child(1)': {
          paddingBottom: 0,
          borderBottom: 'none',
          borderRight: `1px solid ${colors.layout.divider300}`,
          paddingRight: spacing(4),
        },
        '&:nth-child(2)': {
          paddingTop: 0,
          paddingLeft: spacing(4),
        },
      },
    },
    naturalPersonText: {
      ...typo.accentBig,
      fontFamily: typo.accentXL.fontFamily,
    },
    signLabel: {
      display: 'inline-flex',
      borderRadius: borders.radius3,
      alignItems: 'center',
      padding: spacing(1, 3),
      backgroundColor: colors.base.granite50,
      color: colors.additional.purple500,
    },
    signIcon: { display: 'flex' },
  });
};

export default styles;
