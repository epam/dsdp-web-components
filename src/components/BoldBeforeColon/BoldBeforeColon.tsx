import React from 'react';
import Typography, { TypographyProps } from '../Typography/Typography';

export interface BoldBeforeColonProps extends TypographyProps {
  /**
   * Text content to be processed
   */
  children: string | React.ReactNode;
}

/**
 * A wrapper for Typography component that makes text bold from the start to the ":" symbol.
 * All other props are passed directly to the Typography component.
 */
export default function BoldBeforeColon({
  children,
  ...typographyProps
}: Readonly<BoldBeforeColonProps>) {
  // If children is not a string, just render it as is
  if (typeof children !== 'string') {
    return <Typography {...typographyProps}>{children}</Typography>;
  }

  const text = children;
  const colonIndex = text.indexOf(':');

  // If there's no colon, just render the text as is
  if (colonIndex === -1) {
    return <Typography {...typographyProps}>{text}</Typography>;
  }

  // Split the text into parts: before colon (to be bold) and after colon
  const beforeColon = text.substring(0, colonIndex + 1); // Include the colon in the bold part
  const afterColon = text.substring(colonIndex + 1);

  return (
    <Typography {...typographyProps}>
      <strong>{beforeColon}</strong>
      {afterColon}
    </Typography>
  );
}
