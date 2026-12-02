import React from 'react';
import Dialog, { DialogProps } from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogTitle from '@material-ui/core/DialogTitle';
import Box from '@material-ui/core/Box';
import { WithStyles, WithWidth } from '@material-ui/core';
import zIndex from '@material-ui/core/styles/zIndex';
import Button, { ButtonVariants } from '#web-components/components/Button';
import IconButton from '#web-components/components/IconButton';
import Close from '@material-ui/icons/Close';

import styles from './Modal.styles';

export type ModalProps = Pick<DialogProps,
'scroll' | 'fullScreen' | 'disableEscapeKeyDown' | 'onEntered' | 'keepMounted' | 'children'> & {
  isOpen: boolean;
  hasCloseBtn?: boolean;
  onOpenChange: (isOpen: boolean) => void;
  cancelText?: string;
  submitText?: string;
  title?: string | React.ReactNode;
  onSubmit?: () => void;
  onClose?: () => void;
  isPopUp?: boolean;
  noPadding?: boolean;
  disableBackdropClick?: boolean;
  modalzIndex?: number;
  icon?: React.ReactNode;
  submitBtnDisabled?: boolean;
  submitButtonVariant?: ButtonVariants;
  closeButtonVariant?: ButtonVariants;
};

export interface Props extends WithWidth, WithStyles<typeof styles>, ModalProps { }

export default class Modal extends React.Component<Props & WithStyles<typeof styles>> {
  handleClose = () => {
    const { onOpenChange, onClose } = this.props;
    const onCloseModal = onClose || (() => undefined);
    onOpenChange(false);
    onCloseModal();
  };

  handleDialogClose = () => {
    const { disableBackdropClick } = this.props;

    if (disableBackdropClick) {
      return;
    }

    this.handleClose();
  };

  render() {
    const {
      children,
      isOpen,
      title,
      cancelText,
      submitText,
      scroll = 'paper',
      onSubmit,
      hasCloseBtn,
      fullScreen,
      disableEscapeKeyDown,
      classes,
      modalzIndex = zIndex.modal,
      icon,
      width,
      onEntered,
      keepMounted,
      submitBtnDisabled = false,
      submitButtonVariant = ButtonVariants.primary,
      closeButtonVariant = ButtonVariants.secondary,
    } = this.props;

    return (
      <Dialog
        open={isOpen}
        onClose={this.handleDialogClose}
        aria-labelledby="form-dialog-title"
        classes={{ paper: classes.paper }}
        style={{ zIndex: modalzIndex }}
        scroll={scroll}
        fullScreen={fullScreen}
        disableEscapeKeyDown={disableEscapeKeyDown}
        onEntered={onEntered}
        keepMounted={keepMounted}
      >
        {icon && <Box className={classes.icon}>{icon}</Box>}
        <DialogTitle
          disableTypography
          classes={{
            root: classes.dialogTitle,
          }}
        >
          {title || ''}
          {hasCloseBtn
            && (
              <IconButton
                size={width === 'xs' || width === 'mobile' || width === 'tabletS' ? 'medium' : 'large'}
                aria-label="close"
                onClick={this.handleClose}
                className={classes.closeHeaderBtn}
              >
                <Close />
              </IconButton>
            )}
        </DialogTitle>

        <DialogContent classes={{ root: classes.dialogContent }}>
          {children}
        </DialogContent>

        {(submitText || cancelText) && (
          <DialogActions
            disableSpacing
            classes={{
              root: classes.dialogActions,
            }}
          >
            {
              submitText && (
                <Button
                  size="large"
                  onClick={onSubmit}
                  className={classes.submitBtn}
                  disabled={submitBtnDisabled}
                  variant={submitButtonVariant}
                >
                  {submitText}
                </Button>
              )
            }
            {
              cancelText && (
                <Button size="large" onClick={this.handleClose} variant={closeButtonVariant}>
                  {cancelText}
                </Button>
              )
            }
          </DialogActions>
        )}
      </Dialog>
    );
  }
}
