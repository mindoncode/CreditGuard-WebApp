import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';

const SelfCreditCardPropTypes = {
  data: PropTypes.any.isRequired,
  bg: PropTypes.string.isRequired,
  iconBg: PropTypes.string.isRequired,
  height: PropTypes.string,
  minWidth: PropTypes.string,
};
type Props = InferProps<typeof SelfCreditCardPropTypes> | AnyObject;

function SelfCreditCard(props: Props) {
  const { data, bg, iconBg, height, minWidth } = props;
  return (
    <Box
      data-aos='fade-up'
      className={`w-full p-8 gap-6 flex flex-col ${bg} ${height} rounded-3xl ${minWidth}`}
    >
      <Box
        className={`flex  ${iconBg} rounded-xl w-14 h-14 items-center justify-center`}
      >
        <Image source={data.icon} classes='w-6 h-6' />
      </Box>
      <Box className='flex flex-col gap-3'>
        <Box className='w-[244px]'>
          <Text
            title={data.title}
            kind='caption'
            classes='!text-white !font-semibold'
          />
        </Box>
        <Box className='w-[244px]'>
          <Text title={data.content} kind='comment' classes='!text-white-70' />
        </Box>
      </Box>
    </Box>
  );
}

export default SelfCreditCard;
