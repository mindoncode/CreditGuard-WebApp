import { Box, Rating } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';

const ResultCardPropTypes = {
  data: PropTypes.any.isRequired,
  delay: PropTypes.number.isRequired,
};
type Props = InferProps<typeof ResultCardPropTypes> | AnyObject;

function ResultCard(props: Props) {
  const { data, delay } = props;
  return (
    <Box
      className='flex flex-col w-[350px] h-[482px] p-8  rounded-3xl !bg-white justify-between'
      data-aos='fade-up'
      data-aos-delay={400 + delay * 100}
    >
      <Box className='flex flex-col gap-8'>
        <Rating
          name='read-only'
          value={data.star}
          readOnly
          className='!text-orange flex gap-1'
        />
        <Text title={data.content} kind='comment' classes='!text-gray-800-70' />
      </Box>
      <Box className='flex flex-row gap-4 items-center'>
        <Image source={data.avatar} classes='w-12 h-12' />
        <Box className='flex flex-row'>
          <Text
            title={`${data.sender}.,`}
            kind='caption'
            classes='!text-gray-800'
          />
          <Text title={data.age} kind='caption' classes='!text-gray-800' />
        </Box>
      </Box>
    </Box>
  );
}

export default ResultCard;
