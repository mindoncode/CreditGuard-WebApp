import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../components';
import { AnyObject } from '../../../types';
import { IdentityTheftTypes } from '../../../utils/data';
import IdentityCard from './IdentityCard';

const AdvancingCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof AdvancingCreditPropTypes> | AnyObject;

function IdentityTypes(props: Props) {
  const { fullScreen } = props;
  return (
    <Box className='items-center !bg-[#f6f6f6] flex flex-col gap-[54px] px-4 py-20 md:gap-14 md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 w-full justify-center items-center'>
        <Box className='flex flex-col gap-4'>
          <Box data-aos='fade-up'>
            <Text
              title='Identify the Types, Secure Your Life'
              kind='subtitle4'
              classes='!text-green-500 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Understanding Identity Theft'
              kind='lgTitle'
              classes='!text-center'
            />
          </Box>
        </Box>
        <Box className='md:w-[630px]' data-aos='fade-up'>
          <Text
            title='AIIDPRO empowers you to recognize, respond to, and recover from each type, protecting your identity and restoring your security.'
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
          {IdentityTheftTypes.map((item) => (
            <IdentityCard
              data={item}
              key={item.id}
              minWidth='md:!min-w-[416px]'
              bg='!bg-gray-700'
              iconBg='!bg-[#545A5F]'
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default IdentityTypes;
