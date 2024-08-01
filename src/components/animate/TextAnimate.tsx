import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { type AnyObject } from '../../types';
import animationVarients from './variants';

const TextAnimatePropTypes = {
  text: PropTypes.string.isRequired,
  typography: PropTypes.oneOf([
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'subtitle1',
    'subtitle2',
    'body1',
    'body2',
  ]),
  variants: PropTypes.oneOfType([PropTypes.object]),
  sx: PropTypes.oneOfType([PropTypes.object]),
};

type TextAnimateTypes = InferProps<typeof TextAnimatePropTypes> | AnyObject;

function TextAnimate({
  text,
  typography,
  variants,
  sx,
  ...other
}: TextAnimateTypes) {
  return (
    <Box
      component={motion.h1}
      sx={{
        typography: typography || 'h1',
        overflow: 'hidden',
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      {text.split('').map((letter: string, index: number) => (
        <motion.span
          key={`${index + 1}-${letter}`}
          variants={variants || animationVarients.varFade().inUp}
        >
          {letter}
        </motion.span>
      ))}
    </Box>
  );
}

TextAnimate.propTypes = TextAnimatePropTypes;

export default TextAnimate;
