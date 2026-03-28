import React, { useCallback, useRef, useEffect } from 'react';
import Popper from '#web-components/components/Popper';
import MdtuButton from '#web-components/components/Button';
import IconButton from '#web-components/components/IconButton';
import { ButtonType, PopperButtonProps } from '#web-components/types/popper';

const ButtonComponents = {
  default: MdtuButton,
  icon: IconButton,
};

export default function PopperButton({
  children, placement, timeout, buttonProps, buttonType, zIndex, disablePortal, open = false, onClose,
}: PopperButtonProps & { open?: boolean, onClose?: (open: boolean) => void }) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const [show, setShow] = React.useState<boolean>(open);

  useEffect(() => {
    setShow(open);
  }, [open]);

  useEffect(() => {
    onClose?.(show);
  }, [onClose, show]);

  const handleClose = useCallback(() => {
    setShow(false);
    onClose?.(false);
  }, [onClose]);

  const handleClick = useCallback(() => {
    setShow((prevState) => !prevState);
  }, []);

  const Button = ButtonComponents[buttonType || ButtonType.default];
  return (
    <>
      <Button
        {...buttonProps}
        ref={buttonRef}
        onClick={handleClick}
      />
      <Popper
        zIndex={zIndex}
        open={show}
        anchorEl={buttonRef}
        placement={placement}
        timeout={timeout}
        onClose={handleClose}
        disablePortal={disablePortal}
      >
        {children}
      </Popper>
    </>
  );
}
