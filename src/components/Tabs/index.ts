import { withStyles } from '@material-ui/core';
import withMediaQuery from '#web-components/hoc/withMediaQuery';
import styles from './Tabs.styles';
import Tabs from './Tabs';
import TabPanel from './components/TabPanel';

export { TabPanel };

export default withMediaQuery(withStyles(styles)(Tabs));
