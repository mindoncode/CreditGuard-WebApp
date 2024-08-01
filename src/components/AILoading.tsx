import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';

import { AnyObject } from '../types';
import { IMAGES } from '../utils';
import Image from './Image';
import Text from './Text';

const AILoadingPropTypes = {
  visible: PropTypes.bool.isRequired,
  text: PropTypes.string,
};
type Props = InferProps<typeof AILoadingPropTypes> | AnyObject;

function AILoading({ visible, text }: Props) {
  const [degree, setDegree] = useState<number>(0);

  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        setDegree((v) => v + 30);
      }, 100);
    } else {
      setDegree(0);
    }
  }, [visible, degree]);

  if (!visible) return <Box />;

  return (
    <Box className='fixed flex justify-center items-center top-0 left-0 right-0 w-full h-full bottom-0 z-[9999] bg-gray-900 bg-opacity-80'>
      <Box className='relative flex justify-center items-center'>
        <Box className='absolute bg-[#444] rounded-full w-[calc(100%-8px)] h-[calc(100%-8px)]' />
        <img
          src={IMAGES.aiLoading}
          alt='img'
          className='w-[280px] h-[280px]'
          // style={{ transform: rotate(`${degree}deg`) }}
          style={{ rotate: `${degree}deg` }}
        />
        <Image
          classes='absolute w-[155px] h-[155px]'
          source={IMAGES.logoEmpty}
        />
        <Text
          classes='!absolute !text-white !text-lg !mt-80'
          title={text || 'Loading...'}
        />
      </Box>
    </Box>
  );
}

export default AILoading;
