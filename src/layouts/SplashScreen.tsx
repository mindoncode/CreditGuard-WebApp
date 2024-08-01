import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import React from 'react';

import { Image, Text } from '../components';
import { IMAGES } from '../utils';

function Splash() {
  return (
    <Box className='fixed flex justify-center items-center top-0 left-0 !w-screen !h-screen z-[9999] bg-gray-900'>
      <motion.div
        className='box bg-[#C12744] w-[180px] h-[180px] md:w-[436px] md:h-[436px] z-30'
        animate={{
          scale: [1, 1, 1, 0.6, 0.436, 0.436, 0],
          borderRadius: [
            '32px',
            '32px',
            '100%',
            '100%',
            '100%',
            '100%',
            '100%',
          ],
          x: [
            0,
            0,
            0,
            0,
            window.innerWidth > 640 ? -88 : -40,
            window.innerWidth > 640 ? -88 : -40,
            window.innerWidth > 640 ? -88 : -40,
          ],
          opacity: [1, 1, 1, 1, 1, 0, 0],
        }}
        transition={{
          duration: 5,
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
        }}
      />
      <motion.div
        className='absolute z-40'
        animate={{
          scale: [1, 1, 0],
        }}
        transition={{
          duration: 3,
          ease: ['easeOut', 'easeOut'],
          times: [0, 0.8, 1],
        }}
      >
        <Text
          classes='text-white text-lg md:!text-4xl'
          title='AI Identify Pro'
        />
      </motion.div>
      <div className='absolute'>
        <Box className='relative flex justify-center items-center overflow-y-hidden w-[320px] md:w-[788px] h-10 md:h-20'>
          <motion.div
            className='absolute w-[320px] md:w-[788px] top-10 md:top-20'
            animate={{
              y: [0, 0, window.innerWidth > 640 ? -80 : -40],
            }}
            transition={{
              duration: 5,
              ease: ['easeOut', 'easeOut'],
              times: [0, 0.7, 1],
            }}
          >
            <Image source={IMAGES.logo} />
          </motion.div>
        </Box>
      </div>
      <Image
        source={IMAGES.splashBg}
        classes='absolute w-full h-full object-fill md:object-contain'
      />
    </Box>
  );
}

export default Splash;
