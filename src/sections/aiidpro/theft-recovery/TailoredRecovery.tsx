import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';
import { RecoverySteps } from '../../../utils/data';
import IdentityCard from './IdentityCard';

const AdvancingCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof AdvancingCreditPropTypes> | AnyObject;

function TailoredRecovery(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='flex w-full items-center justify-center  !bg-gray-700'>
      <Box
        className={`${fullScreen ? 'flex-row  justify-between' : ' flex-col gap-20 justify-start'} flex  max-w-[1400px] pt-[96px] md:pt-[140px] w-[90%]`}
      >
        <Box
          className={`${fullScreen ? 'justify-between  h-screen sticky top-0 pt-20' : 'gap-8 justify-center p-0'} flex flex-col   `}
        >
          <Box className='flex flex-col gap-8 md:h-[299px] md:w-[583px] justify-center'>
            <Box className='flex flex-col gap-4 '>
              <Box data-aos='fade-up'>
                <Text
                  title='Tailored Recovery with AI Precision'
                  kind='subtitle3'
                  classes='!text-green-100'
                />
              </Box>
              <Box data-aos='fade-up'>
                <Text
                  title='Steps to Recovery'
                  kind='lgTitle'
                  classes='!text-white'
                />
              </Box>
            </Box>
            <Box className='flex md:w-[389px]' data-aos='fade-up'>
              <Text
                title={`AIIDPRO's approach integrates strategic actions with our AI's precision, ensuring a thorough recovery and robust defense of your identity.`}
                kind='comment'
                classes='!text-white-70'
              />
            </Box>
          </Box>
          <Box
            data-aos='fade-up'
            className={`${fullScreen ? 'w-[390px] h-[260px]' : 'w-[231px] '} `}
          >
            <Image source={IMAGES.groupImage} classes='w-full h-full' />
          </Box>
        </Box>
        <Box
          data-aos='fade-up'
          className={`flex items-start flex-col flex-none gap-8 h-min justify-start overflow-visible pb-14 md:pb-[140px] ${fullScreen ? 'w-[526px]' : 'w-full'} `}
        >
          {RecoverySteps.map((item) => (
            <IdentityCard
              data={item}
              key={item.id}
              bg='!bg-[#4D526B]'
              iconBg='!bg-[#676F7B]'
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default TailoredRecovery;
