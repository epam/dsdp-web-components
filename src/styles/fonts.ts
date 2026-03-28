import robotoMonoRegular from './themes/OSDefaultLight/fonts/RobotoMono-Regular.woff2';
import NotoSansRegular from './themes/OSDefaultLight/fonts/NotoSans-Regular.ttf';
import NotoSansMedium from './themes/OSDefaultLight/fonts/NotoSans-Medium.ttf';
import NotoSansSemiBold from './themes/OSDefaultLight/fonts/NotoSans-SemiBold.ttf';

export const robotoMonoRegularFont = {
  fontFamily: 'RobotoMono-Regular',
  fontStyle: 'normal',
  fontWeight: 400,
  src: `
    url(${robotoMonoRegular}) format('woff2')
  `,
};

export const NotoSansRegularFont = {
  fontFamily: 'NotoSans-Regular',
  src: `url(${NotoSansRegular}) format('truetype')`,
};

export const NotoSansMediumFont = {
  fontFamily: 'NotoSans-Medium',
  src: `url(${NotoSansMedium}) format('truetype')`,
};

export const NotoSansSemiBoldFont = {
  fontFamily: 'NotoSans-SemiBold',
  src: `url(${NotoSansSemiBold}) format('truetype')`,
};
