import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Text } from '../../../components';
import { AnyObject } from '../../../types';

const AdvancingCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
  data: PropTypes.any.isRequired,
};
type Props = InferProps<typeof AdvancingCreditPropTypes> | AnyObject;

function CreditCard(props: Props) {
  const { data, fullScreen } = props;
  return (
    <Box className='w-full flex flex-row gap-4' data-aos='fade-up'>
      <Box className='flex rounded-full !bg-[#353848] items-center justify-center w-[46px] h-[46px]'>
        <Text title={data.id} kind='caption-normal' classes='!text-green-100' />
      </Box>
      <Box className='flex flex-col flex-1 gap-1  justify-between '>
        <Text title={data.title} kind='subtitle2' classes='!font-semibold' />
        <Text
          title={data.content}
          kind='comment'
          classes={`!text-gray-800-70 ${fullScreen ? 'w-[311px]' : ''} `}
        />
      </Box>
    </Box>
  );
}

export default CreditCard;
