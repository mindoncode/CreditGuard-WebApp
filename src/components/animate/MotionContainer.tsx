import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { type AnyObject } from '../../types';
import animationVarients from './variants';

const MotionContainerPropTypes = {
  action: PropTypes.bool,
  animate: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

type MotionContainerTypes =
  | InferProps<typeof MotionContainerPropTypes>
  | AnyObject;

function MotionContainer({
  animate,
  action = false,
  children,
  ...other
}: MotionContainerTypes) {
  if (action) {
    return (
      <Box
        component={motion.div}
        initial={false}
        animate={animate ? 'animate' : 'exit'}
        variants={animationVarients.varContainer()}
        {...other}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      initial='initial'
      animate='animate'
      exit='exit'
      variants={animationVarients.varContainer()}
      {...other}
    >
      {children}
    </Box>
  );
}

MotionContainer.propTypes = MotionContainerPropTypes;

export default MotionContainer;
