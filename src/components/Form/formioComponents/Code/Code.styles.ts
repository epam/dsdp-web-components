import { createStyles, Theme } from '@material-ui/core';
import { COMPONENT_CLASSES } from '#web-components/components/Form/constants';

const selector = `.${COMPONENT_CLASSES.code}`;
export default (theme: Theme) => createStyles({
  [selector]: {
    '&.form-group': {
      '&&': {
        marginBottom: 0,
      },
    },
  },
  '@global': {
    '.formbuilder': {
      '& .mdtuddm-code': {
        border: `2px dashed ${theme.colors.base.grey500}`,
        marginBottom: theme.spacing(2),
        height: theme.spacing(8),
        position: 'relative',

        '&:after': {
          content: "'<code/>'",
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: theme.colors.text.secondary,
        },
      },
    },
  },

});
