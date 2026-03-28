import { Theme, createStyles } from '@material-ui/core/styles';

const styles = ({
  colors,
  spacing,
  flags,
  borders,
}: Theme) => createStyles({
  root: {
    border: flags.boxStyle === 'stroke' ? '2px solid' : 'none',
    borderImageSlice: 1,
    borderImage: flags.boxStyle === 'stroke' ? colors.pageElements.coloredBox.stroke : 'none',
    background: colors.pageElements.coloredBox.background,
    padding: `${spacing(3)}px ${spacing(4)}px`,
    borderRadius: flags.boxStyle === 'stroke' ? 0 : borders.radius2,
  },
});

export default styles;
