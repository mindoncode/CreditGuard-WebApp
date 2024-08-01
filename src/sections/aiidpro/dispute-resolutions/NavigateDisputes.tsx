import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';
import { NavigateDispute } from '../../../utils/data';
import IdentityCard from './IdentityCard';

const NavigateDisputesPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof NavigateDisputesPropTypes> | AnyObject;

function NavigateDisputes(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='flex w-full items-center justify-center  !bg-gray-700'>
      <Box
        className={`${fullScreen ? 'flex-row  justify-between' : ' flex-col gap-20 justify-start'} flex  max-w-[1400px] py-[96px] md:py-0  md:pt-[140px] w-[90%]`}
      >
        <Box
          className={`${fullScreen ? 'justify-between  h-screen sticky top-0 pt-20' : 'gap-8 justify-center p-0'} flex flex-col   `}
        >
          <Box className='flex flex-col gap-8 md:h-[299px] md:w-[583px] justify-center'>
            <Box className='flex flex-col gap-4 '>
              <Box data-aos='fade-up'>
                <Text
                  title='How It Works'
                  kind='subtitle3'
                  classes='!text-green-100'
                />
              </Box>
              <Box data-aos='fade-up' data-aos-delay={800}>
                <Text
                  title='Navigate Disputes with AI Precision'
                  kind='lgTitle'
                  classes='!text-white'
                />
              </Box>
            </Box>
            <Box className='flex' data-aos='fade-up'>
              <Text
                title='Step into the future of dispute resolution with AIIDPRO, where AI innovation and legal expertise converge to defend your credit rights. Benefit from attorney-grade documents, designed with AI precision, to guide you through the dispute process effortlessly.'
                kind='comment'
                classes='!text-white-70'
              />
            </Box>
          </Box>
          <Box
            data-aos='fade-up'
            className={`${fullScreen ? 'w-[376px] h-[343px]' : 'hidden '} `}
          >
            <Image source={IMAGES.FrameDispute} classes='w-full h-full' />
          </Box>
        </Box>
        <Box
          className={`flex items-start flex-col flex-none gap-8 h-min justify-start overflow-visible pb-14 md:pb-[140px] ${fullScreen ? 'w-[526px]' : 'w-full'} `}
        >
          {NavigateDispute.map((item) => (
            <IdentityCard
              data={item}
              key={item.id}
              bg='!bg-[#4D526B]'
              iconBg='!bg-[#676F7B]'
            />
          ))}
          <Box
            className='flex flex-col rounded-3xl !bg-green-100 p-8 gap-6'
            data-aos='fade-up'
          >
            <Text
              title='Begin your journey to credit clarity with AIIDPRO, where innovative technology and legal insights unite to transform your credit dispute process. Achieve success with ease.'
              kind='caption1'
              classes='!text-gray-80070'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default NavigateDisputes;
