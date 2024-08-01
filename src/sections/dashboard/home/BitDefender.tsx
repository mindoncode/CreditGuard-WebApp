import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

import { CommonButton, Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';
import { Plan } from '../../../utils/stripe';

const BitDefenderPropTypes = {
  btnTitle: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  bitdefenderActive: PropTypes.bool.isRequired,
  onBitDefender: PropTypes.func.isRequired,
};
type Props = InferProps<typeof BitDefenderPropTypes> | AnyObject;

function BitDefender({
  btnTitle,
  onBitDefender,
  title,
  bitdefenderActive,
}: Props) {
  const subscription = useSelector((state: any) => state.subscription.data);
  const [plan] = useState<Plan>(subscription.planName);
  return (
    <Box
      data-aos='fade-up'
      className='flex flex-col md:flex-row gap-8 md:gap-14 px-4 md:px-8 w-full py-8 md:py-0  !bg-gray-900 rounded-3xl'
    >
      <Box className='hidden md:flex md:pt-[19px]'>
        <Image
          source={
            plan === Plan.CREDIT_MONITORING && !bitdefenderActive
              ? IMAGES.creditMoni
              : IMAGES.bitdefenderShield
          }
          classes='w-[192px] h-[240px] md:w-[288px] md:h-full'
        />
      </Box>
      <Box className='flex md:hidden md:pt-[19px] justify-center'>
        <Image
          source={
            plan === Plan.CREDIT_MONITORING && !bitdefenderActive
              ? IMAGES.BitdefenderRedResponsiveImage
              : IMAGES.BitdefenderResponsiveImage
          }
          classes='w-[192px] h-[240px] md:w-[288px] md:h-full'
        />
      </Box>
      <Box className='flex flex-col flex-1 justify-center'>
        <Box className='flex flex-col gap-8'>
          <Box className='flex flex-col gap-4'>
            <Box className='flex flex-row gap-2 items-center'>
              <Image source={ICONS.statuseIcon} classes='w-6 h-6' />
              <Text
                title='Bitdefender Total Security'
                kind='subtitle5'
                classes='!text-white'
              />
            </Box>
            <Text title={title} kind='content' classes='!text-white-70' />
          </Box>
          <CommonButton
            title={btnTitle}
            kind='light'
            classes='!text-black md:!w-[157px] !h-12'
            onAction={onBitDefender}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default BitDefender;
