import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { ICONS, IMAGES } from '../utils';
import Image from './Image';
import Text from './Text';

function PreparingLoading() {
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (width >= 966) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);

  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  return (
    <Box className='fixed flex justify-center items-center top-0 left-0 right-0 w-full h-full bottom-0 z-[9999] bg-gray-900 bg-opacity-80'>
      <Box className='relative flex justify-center items-center'>
        <Box className='w-full md:w-[952px] flex flex-col items-center'>
          <Box className='flex justify-center w-[343px] md:w-[457px] !mb-10'>
            <Text
              title='Preparing Your Dashboard...'
              kind='title'
              classes='!text-white !text-center'
            />
          </Box>
          <Box className='flex w-full overflow-auto'>
            {fullScreen ? (
              <Box className='flex flex-row gap-6 mb-14 w-full'>
                {['TransUnion', 'Experian', 'Equifax'].map((item, index) => (
                  <Box
                    className='min-w-[301.33px] min-h-[322px] !bg-gray-50 rounded-xl p-8'
                    key={`${`key${index}`}`}
                  >
                    <Box className='flex flex-col gap-6'>
                      <Text
                        title={item}
                        classes='!font-normal !text-lg !text-gray-800 !text-center'
                      />
                      <Box className='flex-1 relative'>
                        <Image source={IMAGES.chart} classes='w-full h-full' />
                        <Image
                          source={ICONS.redLoader}
                          classes='w-[212px] h-[212] absolute top-[7px] left-[12px]'
                        />
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <Box className='md:!w-full' sx={{ width: swipeWidth() }}>
                <Swiper
                  slidesPerView='auto'
                  spaceBetween={24}
                  autoplay
                  className='flex flex-col lg:hidden !mx-0'
                >
                  {['TransUnion', 'Experian', 'Equifax'].map((item, index) => (
                    <SwiperSlide key={`${`key${index}`}`} className='!w-max'>
                      <Box
                        className='w-[301.33px] h-[322px] md:min-w-[301.33px] md:min-h-[322px] !bg-gray-50 rounded-xl p-8'
                        key={`${`key${index}`}`}
                      >
                        <Box className='flex flex-col gap-6'>
                          <Text
                            title={item}
                            classes='!font-normal !text-lg !text-gray-800 !text-center'
                          />
                          <Box className='flex-1 relative'>
                            <Image
                              source={IMAGES.chart}
                              classes='w-full h-full'
                            />
                            <Image
                              source={ICONS.redLoader}
                              classes='w-[212px] h-[212] absolute top-[7px] left-[12px]'
                            />
                          </Box>
                        </Box>
                      </Box>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Box>
            )}
          </Box>
          <Box className='flex w-[343px] md:w-[392px] flex-col gap-6'>
            <Text
              title='AI is analyzing your information to provide you with bespoke insights'
              classes='!font-normal !text-lg !text-white !text-center'
            />
            <Text
              title='Please wait...'
              classes='!font-normal !text-lg !text-[#949494] !text-center'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default PreparingLoading;
