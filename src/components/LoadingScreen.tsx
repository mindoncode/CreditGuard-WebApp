import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';

import { type AnyObject } from '../types';
import { IMAGES } from '../utils';
import AILoading from './AILoading';
import Image from './Image';
import { ProgressBarStyle } from './ProgressBar';
import Text from './Text';

const RootStyle = styled('div')(({ theme }) => ({
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 99999,
  width: '100%',
  height: '100%',
  position: 'fixed',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.background.default,
}));

const LoadingScreenPropTypes = {
  isFullScreen: PropTypes.bool,
  isDarkMode: PropTypes.bool,
};

type LoadingScreenTypes = InferProps<typeof LoadingScreenPropTypes> | AnyObject;

const LoadingScreenDefaultProps: LoadingScreenTypes = {
  isFullScreen: true,
  isDarkMode: false,
};

function LoadingScreen({
  isFullScreen,
  isDarkMode,
  ...other
}: LoadingScreenTypes) {
  const [degree, setDegree] = useState<number>(0);

  useEffect(() => {
    setTimeout(() => {
      setDegree((v) => v + 10);
    }, 100);
  }, [degree]);
  return (
    <>
      <ProgressBarStyle />
      {isFullScreen ? (
        <RootStyle {...other}>
          <Box className='flex flex-col items-center justify-center w-ful'>
            <AILoading visible text='Loading...' />
          </Box>
        </RootStyle>
      ) : (
        <Box className='flex flex-col items-center justify-center w-ful mt-6 mb-8'>
          <Box className='relative flex justify-center items-center'>
            <Box className='absolute bg-[#444] rounded-full w-[calc(100%-8px)] h-[calc(100%-8px)]' />
            <img
              src={IMAGES.aiLoading}
              alt='img'
              className='w-[160px] h-[160px]'
              style={{ rotate: `${degree}deg` }}
            />
            <Image
              classes='absolute w-[80px] h-[80px]'
              source={IMAGES.logoEmpty}
            />
          </Box>
          {isDarkMode ? (
            <Text
              classes='!text-[16px] text-white p-2 !-tracking-[0.01em]'
              title='Loading...'
            />
          ) : (
            <Text
              classes='!text-[16px] p-2 !-tracking-[0.01em]'
              title='Loading...'
            />
          )}
        </Box>
      )}
    </>
  );
}

LoadingScreen.propTypes = LoadingScreenPropTypes;

LoadingScreen.defaultProps = LoadingScreenDefaultProps;

export default LoadingScreen;
