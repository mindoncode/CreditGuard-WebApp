import { Box, Grid } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../components';
import { AnyObject } from '../../../types';
import { SafeguardItems } from '../../../utils/data';
import IdentityCard from './IdentityCard';

const SafeguardPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof SafeguardPropTypes> | AnyObject;

function Safeguard(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center !bg-gray-700 flex flex-col gap-[54px] px-4 py-20 md:gap-14 md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 justify-center items-center md:w-[620px]'>
        <Box className='flex flex-col gap-4 justify-center items-center'>
          <Box data-aos='fade-up'>
            <Text
              title='Safeguard Your Digital Future'
              kind='subtitle4'
              classes='!text-green-100 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Maintaining Digital Health Post-Recovery'
              kind='lgTitle'
              classes='!text-center !text-white'
            />
          </Box>
        </Box>
        <Box className='md:w-[657px] justify-center' data-aos='fade-up'>
          <Text
            title='Adopting these practices ensures your digital health remains robust, minimizing the risk of future identity theft and maintaining the integrity of your personal information.'
            kind='comment'
            classes='!text-white-70 !text-center'
          />
        </Box>
      </Box>
      <Box
        className={`flex w-full ${fullScreen ? 'flex-row' : 'flex-col'} justify-center`}
      >
        <Box
          className={`flex  w-full gap-4 ${fullScreen ? 'flex-row max-w-[1440px]' : 'flex-col'} justify-center`}
        >
          <Grid container spacing={2} columns={12}>
            {SafeguardItems.map((item) => (
              <Grid item md={fullScreen ? 4 : 12} key={item.id}>
                <IdentityCard
                  data={item}
                  key={item.id}
                  minWidth='md:!min-w-[308px]'
                  height='!h-[262px]'
                  bg='!bg-[#4D526B]'
                  iconBg='!bg-[#676F7B]'
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default Safeguard;
