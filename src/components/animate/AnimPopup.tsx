import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import React from 'react';

export type Props = {
  duration?: number;
  width: number;
  height: number;
  delay?: number;
  classes?: string;
  children: any;
};

function AnimPopup(props: Props) {
  const {
    duration = 1,
    width,
    height,
    delay = 0,
    classes = '',
    children,
  } = props;

  return (
    <Box
      className={`relative flex justify-center items-center overflow-y-hidden ${classes}`}
      sx={{ height, width, minWidth: width }}
    >
      <motion.div
        animate={{
          y: [0, height * -1],
          opacity: [0, 1],
        }}
        transition={{
          duration,
          ease: 'easeOut',
          times: [0, 1],
          delay,
        }}
        className='absolute'
        style={{ top: height }}
      >
        {children}
      </motion.div>
    </Box>
  );
}

export default AnimPopup;
