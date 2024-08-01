import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../components';
import { AnyObject } from '../../../types';
import { FTCReportItems } from '../../../utils/data';
import IdentityCard from './IdentityCard';

const IntegratingFTCPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof IntegratingFTCPropTypes> | AnyObject;

function IntegratingFTC(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center !bg-gray-700 flex flex-col gap-[54px] px-4 py-20 md:gap-14 md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 justify-center items-center'>
        <Box className='flex flex-col gap-4 justify-center items-center'>
          <Box data-aos='fade-up'>
            <Text
              title='Streamlining Your Legal Documentation'
              kind='subtitle4'
              classes='!text-green-100 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Integrating FTC Report with AIIDPRO'
              kind='lgTitle'
              classes='!text-center !text-white'
            />
          </Box>
        </Box>
        <Box className='md:w-[632px] justify-center' data-aos='fade-up'>
          <Text
            title='AIIDPRO ensures your FTC report not only stands as a strong legal document but also actively contributes to your identity theft recovery, optimizing the process with precision.'
            kind='comment'
            classes='!text-white-70 !text-center'
          />
        </Box>
      </Box>
      <Box
        className={`flex w-full items-center justify-center ${fullScreen ? 'flex-row' : 'flex-col'}`}
      >
        <Box
          className={`flex  w-full gap-4 ${fullScreen ? 'flex-row max-w-[1440px] h-[344px]' : 'flex-col'} justify-center`}
        >
          {FTCReportItems.map((item) => (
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

export default IntegratingFTC;
