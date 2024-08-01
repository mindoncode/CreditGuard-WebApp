import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';

const StartRecoveryPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof StartRecoveryPropTypes> | AnyObject;

function StartRecovery(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center flex flex-col gap-[54px] px-4 py-20 md:gap-14 md:px-20 md:pb-[140px] relative w-full'>
      <Box
        className={` flex ${fullScreen ? 'flex-row ' : 'flex-col gap-14'} items-center  w-full relative p-6 md:px-20 md:py-14 justify-between   rounded-3xl !bg-gray-700 `}
      >
        <Box className='w-[258px] md:w-[412px] md:h-[551px]' data-aos='fade-up'>
          <Image source={IMAGES.startRecoveryAdv} classes='w-full h-full' />
        </Box>
        <Box
          className={`flex flex-col gap-10 ${fullScreen ? 'w-[583px]' : 'w-full'} `}
        >
          <Box className='flex flex-col gap-8'>
            <Box data-aos='fade-up'>
              <Text
                title='Start Your Recovery Journey Now'
                kind='lgTitle'
                classes=' !text-white'
              />
            </Box>
            <Box data-aos='fade-up'>
              <Text
                title={`Take control of your identity and financial future today. With AIIDPRO's comprehensive tools and expert guidance, begin the journey towards complete recovery and peace of mind.`}
                kind='comment'
                classes='!text-white-70'
              />
            </Box>
          </Box>
          <Box
            data-aos='fade-up'
            className={`flex flex-col md:flex-row w-ful items-centerl gap-4 ${fullScreen ? 'pr-[67px]' : ''} `}
          >
            <CommonButtonBase
              title='View Reports'
              kind='transparentGreen'
              classes='w-full h-[71px] !text-lg hover:!text-black !border-solid !border !border-[#868891] !rounded-3xl'
            />
            <CommonButtonBase
              title='Begin Recovery'
              kind='red'
              classes='w-full h-[71px] !text-lg !rounded-3xl'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default StartRecovery;
