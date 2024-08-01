import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Box } from '@mui/material';
import React from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Text } from '../../../components';
import { RealResultData } from '../../../utils/data';
import ResultCard from './ResultCard';

function RealResults() {
  const swipeWidth = () => {
    return window.innerWidth - 32;
  };

  return (
    <Box className='items-center !bg-[#f6f6f6] flex flex-col gap-[54px] px-4 py-20 md:gap-[58px] md:px-20 md:py-[140px] relative w-full'>
      <Box className='flex flex-col gap-6 justify-center items-center'>
        <Box
          className='flex flex-col gap-4 justify-center items-center'
          data-aos='fade-up'
        >
          <Text
            title='Real Results, Real Impact'
            classes='!text-center !text-[35px] md:!text-[50px] !font-bold !leading-[42px] md:!leading-[65px] !-tracking-[0.3px] md:!-tracking-[0.01em]'
          />
        </Box>
        <Box className='md:w-[921px] justify-center' data-aos='fade-up'>
          <Text
            title='Discover the journeys of those who have turned potential disasters into stories of empowerment with AIIDPRO. Our users share how proactive credit monitoring and strategic dispute resolutions have restored their financial integrity and confidence, showcasing the real-world impact of our services.'
            kind='comment'
            classes='!text-[#636363] !text-center'
          />
        </Box>
      </Box>
      <Box className='!w-full' sx={{ width: swipeWidth() }}>
        <Swiper
          slidesPerView='auto'
          spaceBetween={15}
          navigation
          modules={[Navigation]}
          autoplay
          grabCursor
          className='flex flex-col lg:hidden !mx-0'
        >
          {RealResultData.map((item: any, index: number) => (
            <SwiperSlide key={item.id} className='!w-max'>
              <ResultCard data={item} delay={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}

export default RealResults;
