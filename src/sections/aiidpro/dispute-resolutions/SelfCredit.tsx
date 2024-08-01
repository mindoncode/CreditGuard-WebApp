import { Box, Grid } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';
import { SelfCredits } from '../../../utils/data';
import SelfCreditCard from './SelfCreditCard';

const SelfCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof SelfCreditPropTypes> | AnyObject;

function SelfCredit(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center flex flex-col gap-[54px] px-4 py-20 md:gap-20 md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 justify-center items-center md:w-[70%]'>
        <Box className='flex flex-col gap-4' data-aos='fade-up'>
          <Text
            title='Your Credit, Your Rights'
            kind='lgTitle'
            classes='!text-center'
          />
        </Box>
        <Box className='' data-aos='fade-up'>
          <Text
            title='With AIIDPRO, elevate your credit advocacy through expertly crafted disputes, harnessing the comprehensive strength of the Fair Credit Reporting Act for significant results.'
            kind='comment'
            classes='!text-gray-500 !text-center'
          />
        </Box>
      </Box>
      <Box
        className={`flex w-full ${fullScreen ? 'flex-row' : 'flex-col'} justify-center`}
      >
        <Box
          className={`flex  w-full gap-4 ${fullScreen ? ' max-w-[1440px]' : ''} flex-col justify-center`}
        >
          <Grid container spacing={2} columns={12}>
            {SelfCredits.map((item) => (
              <Grid item md={6} lg={fullScreen ? 3 : 6} key={item.id}>
                <SelfCreditCard
                  data={item}
                  key={item.id}
                  height='md:!h-[252.8px]'
                  bg='!bg-gray-700'
                  iconBg='!bg-[#535B5F]'
                />
              </Grid>
            ))}
          </Grid>
          <Box
            className='flex items-center justify-center  '
            data-aos='fade-up'
          >
            <Box className='flex flex-col md:flex-row gap-8 md:w-[632px] py-8 md:py-[53px] !bg-green-100 rounded-3xl px-8 md:items-center'>
              <Image source={IMAGES.frameNoti} classes='w-[157px] h-[156px]' />
              <Text
                title='Navigate away from the inefficiency of generic disputes with AIIDPRO, propelling you towards swift resolution and actionable financial insights.'
                kind='caption1'
                classes='!text-gray-800-70'
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SelfCredit;
