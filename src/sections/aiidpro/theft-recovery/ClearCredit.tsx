import { Box, Grid } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ClearCreditItems } from '../../../utils/data';
import CreditCard from './CreditCard';

const ClearCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof ClearCreditPropTypes> | AnyObject;

function ClearCredit(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center !bg-[#f6f6f6] flex flex-col gap-[54px] px-4 py-20 md:gap-14 md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 justify-center items-center'>
        <Box className='flex flex-col gap-4 justify-center items-center'>
          <Box data-aos='fade-up'>
            <Text
              title='Your Pathway to Clear Credit'
              kind='subtitle4'
              classes='!text-green-500 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Navigating Dispute Resolution'
              classes='!text-center !text-[35px] md:!text-[50px] !font-bold !leading-[42px] md:!leading-[65px] !-tracking-[0.3px] md:!-tracking-[0.01em]'
            />
          </Box>
        </Box>
        <Box className='md:w-[657px] justify-center' data-aos='fade-up'>
          <Text
            title='AIIDPRO enhances your dispute resolution with a blend of AI precision and legal expertise, guiding you from identification to assertive follow-up'
            kind='comment'
            classes='!text-gray-500 !text-center'
          />
        </Box>
      </Box>
      <Box
        className={`flex w-full ${fullScreen ? 'flex-row' : 'flex-col'} justify-center`}
      >
        <Box
          className={`flex  w-full gap-4 ${fullScreen ? 'flex-row max-w-[1440px]' : 'flex-col'} justify-center`}
        >
          <Grid container spacing={{ xs: 6, md: 6 }} columns={12}>
            {ClearCreditItems.map((item) => (
              <Grid item sm={12} md={6} lg={4} key={item.id}>
                <CreditCard data={item} key={item.id} fullScreen={fullScreen} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default ClearCredit;
