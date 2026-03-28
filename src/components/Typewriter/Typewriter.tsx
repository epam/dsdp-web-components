import React, { useState, useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import clsx from 'clsx';

import Typography, { TypographyProps } from '../Typography/Typography';

interface TypewriterProps extends Omit<TypographyProps, 'children'> {
  /**
   * Text to be typed - can be a single string or an array of strings to type sequentially
   */
  text: string | string[];
  /**
   * Speed of typing in milliseconds
   */
  speed?: number;
  /**
   * Delay between typing different strings when text is an array (in milliseconds)
   */
  delayBetweenStrings?: number;
  /**
   * Whether to infinitely cycle through the array of strings
   */
  infinity?: boolean;
}

const useStyles = makeStyles(() => ({
  typewriter: {
    display: 'inline-block',
  },
  caret: {
    display: 'inline-block',
    width: '1ch',
    animation: '$blink 0.8s steps(1) infinite',
  },
  '@keyframes blink': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0 },
  },
}));

export default function Typewriter({
  text,
  speed = 70,
  delayBetweenStrings = 500,
  infinity = false,
  className,
  ...typographyProps
}: Readonly<TypewriterProps>) {
  const classes = useStyles();
  const [displayed, setDisplayed] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    let cancelled = false;
    const textArray = Array.isArray(text) ? text : [text];
    const currentText = textArray[currentIndex];
    let speedTimeout: NodeJS.Timeout;
    let wordTimeout: NodeJS.Timeout;

    const getNextIndex = (prevIndex: number): number => {
      // If we're at the end of the array and infinity is true, go back to the beginning
      if (prevIndex >= textArray.length - 1 && infinity) {
        return 0;
      }
      // Otherwise, move to the next string
      return prevIndex + 1;
    };

    const handleWordCompletion = () => {
      if (cancelled) return;

      setDisplayed(''); // Clear the current text
      setCurrentIndex(getNextIndex);
    };

    const shouldContinueToNextWord = (): boolean => {
      return Array.isArray(text) && (currentIndex < textArray.length - 1 || infinity);
    };

    function typeLetter() {
      if (cancelled) return;

      if (i <= currentText.length) {
        setDisplayed(currentText.slice(0, i));
        i += 1;
        speedTimeout = setTimeout(typeLetter, speed);
      } else if (shouldContinueToNextWord()) {
        // We've finished typing the current string and there are more strings to type
        // or we're in infinity mode and need to cycle back to the beginning
        wordTimeout = setTimeout(handleWordCompletion, delayBetweenStrings);
      }
    }

    typeLetter();
    return () => {
      cancelled = true;
      if (speedTimeout) {
        clearTimeout(speedTimeout);
      }
      if (wordTimeout) {
        clearTimeout(wordTimeout);
      }
    };
  }, [text, speed, currentIndex, delayBetweenStrings, infinity]);

  return (
    <Typography
      {...typographyProps}
      className={clsx(classes.typewriter, className)}
    >
      {displayed}
      <span className={classes.caret}>|</span>
    </Typography>
  );
}
