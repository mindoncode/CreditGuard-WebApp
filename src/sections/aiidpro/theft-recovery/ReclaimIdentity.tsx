import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';

const ReclaimIdentityPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof ReclaimIdentityPropTypes> | AnyObject;

function ReclaimIdentity(props: Props) {
  const { fullScreen } = props;
  return (
    <Box
      className={`flex ${fullScreen ? 'flex-row h-[640px] items-center' : 'flex-col gap-14 pt-[96px] py-[96px]'}   max-w-[1400px] justify-between p-0 relative w-[90%]  `}
    >
      <Box className='flex flex-col items-start md:w-[636px] gap-8 h-min justify-start'>
        <Box className='flex flex-col gap-[10px]'>
          <Box data-aos='fade-up' data-aos-delay={200}>
            <Text
              title='AI Theft Recovery'
              kind='subtitle3'
              classes='!text-green-500'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text title='Reclaim Your Identity' kind='xlTitle' />
          </Box>
        </Box>
        <Box data-aos='fade-up'>
          <Text
            title='Identity theft disrupts lives, affecting finances and emotional well-being. At AIIDPRO, we guide you from the moment of discovery to full recovery, empowering you to restore your peace of mind and secure your personal information.'
            kind='caption1'
            classes='!text-gray-500 '
          />
        </Box>
      </Box>
      <Box
        className={`${fullScreen ? 'w-[561px]' : 'w-full rounded-3xl md:py-8'} flex  h-full items-center justify-center md:!bg-gray-700 `}
      >
        <Box className='flex md:h-[491px] md:w-[388px] relative items-center justify-center'>
          <Box className='flex md:h-[467px] md:w-[362px]'>
            <Image source={IMAGES.man} classes='w-full' />
          </Box>
          <Box
            className='w-20 h-20 absolute top-4 md:top-[30px] left-5 items-center justify-center rounded-full flex !bg-gray-800'
            data-aos='fade-up'
            data-aos-delay={600}
          >
            <Image source={ICONS.userViewfinderBlack} classes='w-8 h-8' />
          </Box>
          <Box
            className='w-[52px] h-[52px] absolute top-[172px] -left-[17px] md:left-0 items-center !bg-gray-800 justify-center rounded-full flex'
            data-aos='fade-up'
            data-aos-delay={500}
          >
            <Image source={ICONS.shieldCheckBlack} classes='w-6 h-6' />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ReclaimIdentity;
