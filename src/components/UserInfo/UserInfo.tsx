import React from 'react';
import { Grid, makeStyles } from '@material-ui/core';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import SignatureIcon from '#web-components/components/Icons/SignatureIcon';
import Typography from '#web-components/components/Typography';
import DefaultProfilePhoto from '../../assets/ProfilePhoto.svg?react';

import Info from './components/Info';
import styles from './UserInfo.styles';

const useStyles = makeStyles(styles, { name: 'UserInfo' });

/**
 * UserInfo component props
 * @property {Array} data - Array of info items to display
 */
interface Props {
  hasStamp?: boolean;
  fullName?: string;
  name?: string;
  patronymic?: string,
  className?: string;
  avatarSrc?: string;
  classes?: Partial<ClassNameMap<keyof ReturnType<typeof styles>>>,
  data: {
    label: string;
    value: string;
    dataXpath: { text: string };
    secondaryValue?: boolean;
  }[];
}

/**
 * UserInfo component
 * @param {Props} props - The props for the component
 * @returns {JSX.Element} The rendered UserInfo component
 */
export default function UserInfo({
  data, name, fullName, patronymic, hasStamp, avatarSrc, classes: customClasses = {}, className,
}: Readonly<Props>): JSX.Element {
  const classes = useStyles({ classes: customClasses });
  const { t } = useTranslation();
  return (
    <div className={clsx(classes.root, className)}>
      <div className={classes.outer}>
        <div className={classes.container}>
          <div className={classes.avatar}>
            {avatarSrc
              ? <img src={avatarSrc} alt="" className={classes.avatarImage} data-xpath="profile.userAvatar" />
              : <DefaultProfilePhoto className={classes.avatarImage} data-xpath="profile.userAvatarPlaceholder" />}
          </div>
          <div className={classes.username}>
            <Typography
              variant="accentXLBold"
              component="h3"
              className={classes.name}
            >
              {fullName || name}
              {patronymic && (
                <span style={{ display: 'block' }}>
                  {patronymic}
                </span>
              )}
            </Typography>
          </div>
          <div className={classes.dataSection}>
            <Grid
              container
              className={classes.gridContainer}
            >
              {
                data.filter((item) => !!item.value).map((item) => (
                  <Grid
                    item
                    key={item.label}
                    xs={12}
                    desktopS="auto"
                    className={classes.itemContainer}
                  >
                    <Info
                      caption={item.label}
                      value={item.value ?? ''}
                      secondaryValue={item.secondaryValue}
                      dataXPathConfig={item.dataXpath}
                    />
                  </Grid>
                ))
              }
            </Grid>
          </div>
          {hasStamp && (
          <div className={classes.signSection} data-xpath="profile.sign-info">
            <div className={classes.signLabel}>
              <SignatureIcon className={classes.signIcon} />
              {t('profile.signInfo')}
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
